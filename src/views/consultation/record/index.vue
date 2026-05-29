<template>
    <form-table
        ref="formTableRef"
        :request="getRecordList"
        :config="formConfig"
        :table-column="tableColumn"
    >
        <template #patientInfo="{ row }">
            <p class="fw-medium text-#868B94">
                {{ row.consultationPatient?.patientName }}
            </p>
            <p class="mt-17px text-#868B94">
                {{ genderMap[row.consultationPatient?.gender] }}&nbsp;&nbsp;|&nbsp;&nbsp;{{ row.consultationPatient?.medicalRecordNo }}
            </p>
        </template>

        <template #consultationInfo="{ row }">
            {{ consultType[row.consultType] }}/{{ consultMethod[row.consultMethod] }}
        </template>

        <template #invitedInfo="{ row }">
            <el-text type="primary">
                {{ row.consultationExperts?.length }}人
            </el-text>
            <p>{{ row.inviteDept }}</p>
        </template>

        <template #status="{ row }">
            <el-tag :type="consultStatus[row.consultStatus].type">
                {{ consultStatus[row.consultStatus].text }}
            </el-tag>
        </template>

        <template #action="{ row }">
            <div class="action-group">
                <el-button type="primary" text @click="handleViewReport(row.pk)">
                    {{ $t('consultation.viewReport') }}
                </el-button>|
                <el-button type="primary" text @click="handleViewDetail(row.pk)">
                    {{ $t('detail') }}
                </el-button>
            </div>
        </template>
    </form-table>
</template>

<script lang="ts" setup>
import { getRecordList } from '@/api'

import { consultMethod, consultStatus, consultType, genderMap } from '@/maps'
import { useEnumStore } from '@/stores'

import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const { t } = useI18n()
const enumStore = useEnumStore()
const router = useRouter()

const formTableRef = ref<InstanceType<typeof import('@packages/components/form-table/index.vue').default>>()

const formConfig = computed<any[]>(() => {
    return [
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
                    formTableRef.value?.useResetField?.(['startTime', 'endTime'], 'dateRange')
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

const tableColumn = [
    {
        type: 'index',
        label: t('index[0]'),
        width: '60',
        fixed: 'left',
    },
    {
        label: t('consultation.number'),
        prop: 'pk',
        width: '200',
    },
    {
        label: t('consultation.patientInfo'),
        prop: 'patientInfo',
        slotName: 'default',
    },
    {
        label: t('launchTime'),
        prop: 'launchTime',
    },
    {
        label: t('consultation.info'),
        prop: 'consultationInfo',
        slotName: 'default',
    },
    {
        label: t('consultation.invitedInfo'),
        prop: 'invitedInfo',
        slotName: 'default',
    },
    {
        label: t('consultation.status'),
        prop: 'status',
        slotName: 'default',
    },
    {
        label: t('action'),
        width: '200',
        prop: 'action',
        slotName: 'default',
    },
]

function handleViewReport(pk: string) {
    router.push({
        path: '/consultation/report',
        query: {
            pk,
        },
    })
}

function handleViewDetail(pk: string) {
    router.push({
        path: '/consultation/progress',
        query: {
            pk,
        },
    })
}
</script>

<style lang="scss" scoped>
.action-group :deep(.el-button) {
    @apply m-0;
}
</style>
