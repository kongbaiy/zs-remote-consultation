<template>
    <div class="dialog-container">
        <el-dialog
            v-model="dialogVisible"
            title="选择专家"
            width="60%"
            class="dialog-extends"
        >
            <zs-form-layout
                inline
                :model="queryForm"
                @submit="sendGetExpertUsers"
            >
                <el-form-item class="w-full">
                    <options v-model="queryForm.options" :data="optionsData" />
                </el-form-item>

                <el-form-item prop="orgCode">
                    <el-select
                        v-model="queryForm.orgCode"
                        placeholder="请选择机构"
                        clearable
                    >
                        <el-option
                            v-for="item in hospitals"
                            :key="item.orgCode"
                            :label="item.orgName"
                            :value="item.orgCode"
                        />
                    </el-select>
                </el-form-item>

                <el-form-item prop="titleCode">
                    <el-tree-select
                        v-model="queryForm.titleCode"
                        :data="careerList"
                        placeholder="请选择职称"
                        clearable
                        check-strictly
                        :render-after-expand="false"
                        :props="{
                            value: 'value',
                            label: 'label',
                            children: 'children',
                        }"
                    />
                </el-form-item>

                <el-form-item prop="name">
                    <el-input
                        v-model="queryForm.name"
                        placeholder="请输入专家姓名"
                    />
                </el-form-item>
            </zs-form-layout>

            <div class="expert-list">
                <div
                    v-for="item in expertList"
                    :key="item.pk"
                    class="expert-list-item"
                    :class="{ 'expert-list-item__active': item.active }"
                    @click="handleExpert($event, item)"
                >
                    <p class="expert-link" @click="handleExpertLink(item)">
                        详情
                        <el-icon><ep-arrow-right /></el-icon>
                    </p>
                    <div class="expert-list-header">
                        <img :src="`${user.domainName}/${item.avatar}`" alt="" class="expert-avatar">
                        <div class="expert-info">
                            <p class="expert-name">
                                {{ item.name }}<span class="expert-tag">{{ item.careerCodeLabel }}</span>
                            </p>
                            <p class="expert-text">
                                科室:{{ item.deptName || '--' }}
                            </p>
                        </div>
                    </div>
                    <p class="expert-description">
                        擅长:{{ item.beGoodAt || '--' }}
                    </p>
                    <el-icon :size="10" class="selected-icon">
                        <ep-select />
                    </el-icon>
                </div>
            </div>

            <zs-pagination
                v-model:current-page="queryForm.page"
                v-model:page-size="queryForm.limit"
                :total="totalCount"
                @change="sendGetExpertUsers"
            />

            <div v-show="selectedExpertList.length" class="selected-expert">
                <p class="selected-expert-title">
                    已选会诊专家
                </p>
                <el-scrollbar class="selected-expert-scrollbar">
                    <div class="ml-20px">
                        <template v-for="(item, _index) in selectedExpertList" :key="_index">
                            <expert-tag
                                :name="item.name"
                                :avatar="`${user.domainName}/${item.avatar}`"
                                :dept-name="item.deptName"
                                :hospital-name="item.hospitalName"
                                @delete="handleExpertTagDelete(item.pk)"
                            />
                        </template>
                    </div>
                </el-scrollbar>
            </div>

            <el-divider />

            <div class="button-group">
                <el-button @click="dialogVisible = false">
                    取消
                </el-button>
                <el-button type="primary" @click="handleConfirm">
                    确认
                </el-button>
            </div>
        </el-dialog>
    </div>

    <expert-detail
        v-model="visibleExpertDetail"
        :avatar="`${user.domainName}/${currentExpertInfo.avatar}`"
        :name="currentExpertInfo.name"
        :title="currentExpertInfo.careerCodeLabel"
        :hospital="currentExpertInfo.hospitalName"
        :hospital-level="currentExpertInfo.hospitalLevel"
        :department="currentExpertInfo.deptName"
        :intro="currentExpertInfo.intro"
        :adept="currentExpertInfo.beGoodAt"
    />
</template>

<script lang="ts" setup>
import { getCareer, getExpertUsers, getHospitals } from '@/api'
import { useQuery } from '@packages/hooks'
import { useUserStore } from '@packages/stores'

import options from '../../component/options.vue'
import expertDetail from './expert-detail.vue'
import expertTag from './expert-tag.vue'

const emits = defineEmits(['confirm'])
const dialogVisible = defineModel<boolean>('visible')
const model = defineModel('modelValue')

const { queryForm, totalCount } = useQuery<any>({
    roleType: 2,
    options: 'expert',
})
const user = useUserStore()

const optionsData = [
    { label: '点名专家', value: 'expert' },
    // { label: '点名职称', value: 'title' },
    // { label: '点名科室', value: 'department' },
]
const hospitals = ref<any[]>([])
const careerList = ref<any[]>([])
const expertList = ref<any[]>([])
const currentExpertInfo = ref<any>({})
const visibleExpertDetail = ref<boolean>(false)

const selectedExpertList = computed(() => {
    return expertList.value.filter((item: any) => item.active)
})

sendGetHospitals('A11011038')
sendGetCareer()

function handleExpert(event: any, currentData: any) {
    if (!event.target.classList.contains('expert-link')) {
        currentData.active = !currentData.active
    }
}

function handleExpertLink(currentData: any) {
    currentExpertInfo.value = currentData
    visibleExpertDetail.value = true
}

function handleExpertTagDelete(id: string) {
    for (let i = 0; i < expertList.value.length; i++) {
        if (expertList.value[i].pk === id) {
            expertList.value[i].active = false
            break
        }
    }
}

function handleConfirm() {
    const selected = expertList.value.filter((item: any) => item.active)

    model.value = selected
    dialogVisible.value = false
    emits('confirm', selected)
}

async function sendGetHospitals(orgCode: string) {
    const { data } = await getHospitals(orgCode)

    hospitals.value = data
}

async function sendGetCareer() {
    const { data } = await getCareer()
    const treeData: any[] = data
        .filter((firstLevel: any) => firstLevel.pk && firstLevel.careerName)
        .map((firstLevel: any) => ({
          value: firstLevel.pk?.toString() || firstLevel.careerCode || '',
          label: firstLevel.careerName || '',
          disabled: true,
          children: firstLevel.childs
            ? firstLevel.childs
                .filter((secondLevel: any) => secondLevel.careerCode && secondLevel.careerName)
                .map((secondLevel: any) => ({
                  value: secondLevel.careerCode || '',
                  label: secondLevel.careerName || '',
                }))
            : [],
        }))

    careerList.value = treeData
}

async function sendGetExpertUsers(params: any) {
    const { data } = await getExpertUsers(params)

    expertList.value = data
}
</script>

<style lang="scss" scoped>
.dialog-container :deep(.dialog-extends) {
    @apply min-w-1000px rd-16px;

    background: url("@/assets/images/modal_bg.webp") #fff no-repeat top center/100% 152px;

    .el-dialog__title {
        @apply text-#0d82ff;
    }
}

.dialog-container {
    /* stylelint-disable-next-line selector-class-pattern */
    .el-form--inline .el-select {
        --el-select-width: 240px;
    }

    /* stylelint-disable-next-line selector-class-pattern */
    .el-form--inline .el-input {
        --el-input-width: 240px;
    }
}

.expert-list {
    @apply flex items-center gap-24px flex-wrap mt-24px;
}

.expert-list-item {
    @apply relative box-border p-16px w-[calc(25%-18px)] bg-#f7f7f7 b-1 b-solid b-#d9d9d9 rd-4px cursor-pointer;
}

.expert-list-header {
    @apply flex items-center;
}

.expert-avatar {
    @apply w-56px h-56px rd-50%;
}

.expert-info {
    @apply ml-8px;
}

.expert-name {
    @apply text-14px text-#001832 fw-bold;
}

.expert-tag {
    @apply ml-6px p-x-3px text-10px text-#00b597 fw-bold lh-10px bg-#c5ece8 rd-2px;
}

.expert-text {
    @apply mt-4px text-14px text-#001832;
}

.expert-description {
    @apply mt-8px p-y-8px text-12px text-#868b94 lh-20px b-t-1 b-t-solid b-#e7ecf2;
}

.expert-link {
    @apply absolute top-7px right-9px flex items-center text-12px text-#0d82ff;
}

.selected-icon {
    @apply hidden;
}

.expert-list-item__active {
    @apply b-#0d82ff;

    &::after {
        content: "";

        @apply absolute top-0 left-0 w-full h-full bg-[rgba(13,130,255,0.1)];
    }
}

.expert-list-item__active .selected-icon {
    @apply absolute bottom-0 right-0 display-initial flex items-center justify-end
        w-12px h-12px text-white bg-#0d82ff lh-1 rd-lt-12px;
}

.selected-expert {
    @apply flex items-center mt-27px;
}

.selected-expert-scrollbar {
    @apply flex-1;
}

.button-group {
    @apply flex justify-center m-auto w-244px;
}
</style>
