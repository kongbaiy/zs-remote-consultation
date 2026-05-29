<template>
    <el-tabs v-model="activeTabIndex">
        <el-tab-pane v-for="item, index in tabs" :key="item.name" :label="item.label" :name="item.name">
            <form-table
                :ref="el => formTableRefs[index] = el"
                :request="item.request"
                :config="formConfig"
            >
                <template #table="{ data }">
                    <div v-if="data.length" v-loading="formTableRefs[index].loading" class="card-layout">
                        <card
                            v-for="cItem in data"
                            :key="cItem.id"
                            type="success"
                            :data="cItem"
                        >
                            <template #footer>
                                <div class="flex justify-end">
                                    <el-button
                                        v-if="cItem.consultStatus === 7"
                                        type="primary"
                                        @click="handleReview(cItem)"
                                    >
                                        查看详情
                                    </el-button>

                                    <el-button
                                        v-if="cItem.consultStatus === 0 || cItem.consultStatus === 1 || cItem.consultStatus === 2 || cItem.consultStatus === 3 || cItem.consultStatus === 4"
                                        type="danger"
                                        @click="handleCancelApply(cItem)"
                                    >
                                        取消申请
                                    </el-button>
                                </div>
                            </template>
                        </card>
                    </div>
                    <zs-empty v-else />
                </template>
            </form-table>
        </el-tab-pane>
    </el-tabs>
</template>

<script lang="ts" setup>
import { getInvitationConsultationList, getInvitedConsultationList, updateStatus } from '@/api'
import { CONSULT_STATUS } from '@/enums'
import { useEnumStore } from '@/stores'
import { ElMessageBox } from 'element-plus'

import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Card from './component/card.vue'

const router = useRouter()
const { t } = useI18n()
const enumStore = useEnumStore()

const formTableRefs = ref<any[]>([])
const activeTabIndex = ref(0)

const tabLabel = computed(() => {
    const titleMap: Record<number, string> = {
        0: t('consultation.invitationConsultation'),
        1: t('consultation.invitedConsultation'),
    }

    return (index: number) => {
        const num = formTableRefs.value[index]?.tableData?.length || 0
        return `${titleMap[index]}(${num})`
    }
})

const tabs = computed(() => [
    { label: tabLabel.value(0), name: 0, request: getInvitationConsultationList },
    { label: tabLabel.value(1), name: 1, request: getInvitedConsultationList },
])

const formConfig = computed<any[]>(() => {
    return [
        {
            type: 'button',
            props: {
                type: 'primary',
                onclick: () => {
                    router.push('add')
                },
            },
            text: t('consultation.launch'),

        },
        {
            type: 'input',
            class: 'w-230px',
            props: {
                placeholder: t('pleaseEnter', { key: t('keyword') }),
                model: 'keyword',
            },
            children: [
                {
                    slotName: 'append',
                    type: 'select',
                    style: {
                        margin: 0,
                    },
                    props: {
                        model: 'keywordType',
                        options: enumStore.data?.inviteConsultation,
                        placeholder: t('select', { key: t('type') }),
                        clearable: true,
                        filterable: true,
                        style: {
                            width: '100px',
                        },
                    },
                },
            ],
        },
        {
            type: 'select',
            class: 'w-200px',
            props: {
                placeholder: t('pleaseSelect', { key: t('consultation.type') }),
                model: 'consultationType',
                clearable: true,
                filterable: true,
                options: enumStore.data?.consultationType,
            },
        },
        {
            type: 'select',
            class: 'w-200px',
            props: {
                placeholder: t('pleaseSelect', { key: t('consultation.method') }),
                model: 'consultationMethod',
                clearable: true,
                filterable: true,
                options: enumStore.data?.consultationMethod,
            },
        },
        {
            type: 'datetimerange',
            class: 'w-350px',
            props: {
                rangeSeparator: '至',
                startPlaceholder: '开始时间',
                endPlaceholder: '结束时间',
                format: 'YYYY-MM-DD HH:mm:ss',
                valueFormat: 'YYYY-MM-DD HH:mm:ss',
                model: 'dateRange',
                onChange: () => {
                    if (formTableRefs.value[activeTabIndex.value])
                        formTableRefs.value[activeTabIndex.value].useResetField(['startTime', 'endTime'], 'dateRange')
                },
            },
        },
        {
            type: 'select',
            class: 'w-200px',
            props: {
                placeholder: t('pleaseSelect', { key: t('consultation.status') }),
                model: 'consultStatus',
                clearable: true,
                filterable: true,
                options: enumStore.data?.consultationStatus,
            },
        },
    ]
})

function handleReview(currentData: any) {
       router.push({
        path: '/consultation/progress',
        query: {
          pk: currentData.pk,
        },
      })
}

function handleCancelApply(currentData: any) {
     ElMessageBox.confirm('确定要取消申请吗？，取消后不可恢复！', '提示', {
      message: `确定要取消申请吗？，取消后不可恢复！`,
      type: 'warning',
    }).then(() => {
        sendUpdateStatus({
            consultPk: currentData.pk,
            isReject: false,
            auditStatus: CONSULT_STATUS.CANCELLED,
            originalStatus: currentData.consultStatus,
        })
    }).catch(() => {
    })
}

async function sendUpdateStatus(params: any) {
    await updateStatus(params)

    formTableRefs.value[activeTabIndex.value]?.update()
}
</script>

<style lang="scss" scoped>
.card-layout {
    @apply grid gap-24px md:grid-cols-3 xl:grid-cols-4;
}
</style>
