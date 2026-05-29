<template>
    <div id="write-report-container" class="flex">
        <div class="container-left">
            <p class="base-info-title">
                <img src="@/assets/images/icon/info_icon.png" alt="" class="info-icon">基本信息
            </p>
            <div class="base-info">
                <div class="base-info-item">
                    <p class="base-info-type">
                        会诊类型
                    </p>
                    <p class="base-info-text">
                        {{ content(consultationInfo?.consultTypeLabel) }}
                    </p>
                </div>
                <div class="base-info-item">
                    <p class="base-info-type">
                        院内申请单
                    </p>
                    <p v-if="consultationInfo.consultationPatient?.internalForm" class="base-info-text">
                        <a :href="consultationInfo.consultationPatient?.internalForm" target="_blank" class="base-info-link">查看</a>
                    </p>
                </div>
                <div class="base-info-item flex justify-end">
                    <div>
                        <p class="base-info-type">
                            知情同意书
                        </p>
                        <p v-if="consultationInfo.consultationPatient?.consentUrl" class="base-info-text text-left">
                            <a :href="consultationInfo.consultationPatient?.consentUrl" target="_blank" class="base-info-link">查看</a>
                        </p>
                    </div>
                </div>
            </div>
            <tab-info :data="consultationInfo" :pk="pk" @delete-success="handleDeleteSuccess" />
        </div>

        <div class="container-right">
            <report v-model:loading="saveLoading" type="edit" :data="consultationInfo" :pk="pk" @submit="handleSubmit" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { getConsultationInfo, saveConsultationOpinion } from '@/api'
import { ElMessage } from 'element-plus'
import type { SaveExpertOpinion } from '@/api/index.interface'

import Report from './component/report.vue'

import TabInfo from './component/tab-info.vue'

const route = useRoute()

const pk = route.query.pk as string || ''
const userInfo = JSON.parse(sessionStorage.getItem('userInfo') || '{}')
const consultationInfo = ref<any>({})
const saveLoading = ref<boolean>(false)

sendGetConsultationInfo(pk)

function handleSubmit({ html, text }: any) {
    if (!text) {
        ElMessage({
            type: 'warning',
            message: '请输入会诊意见',
        })

        return
    }
    sendSaveConsultationOpinion({
        consultPk: pk,
        expertCode: userInfo.userCode,
        expertOpinion: html,
        opinion: text,
    })
}

function handleDeleteSuccess() {
    console.log('yes')
    sendGetConsultationInfo(pk)
}

function content(data: any) {
    return data || '--'
}

async function sendGetConsultationInfo(pk: string) {
    const { data } = await getConsultationInfo(pk)
    consultationInfo.value = data
}

async function sendSaveConsultationOpinion(params: SaveExpertOpinion) {
    try {
        saveLoading.value = true
        await saveConsultationOpinion(params)

        saveLoading.value = false

        ElMessage({
            type: 'success',
            message: '保存成功',
        })

        sendGetConsultationInfo(pk)
    } catch {
        ElMessage({
            type: 'warning',
            message: '保存失败，请稍后重试',
        })
    }
}
</script>

<style>
.el-scrollbar:has(#write-report-container) {
    background-color: #f4f9fd;
}
</style>

<style lang="scss" scoped>
/* stylelint-disable-next-line selector-class-pattern */
::v-deep(.el-scrollbar__wrap--hidden-default) {
    @apply bg-#F4F9FD!;
}

.container-left,
.container-right {
    @apply p-16px rd-16px bg-white;
}

.container-left {
    @apply box-border w-33%;
}

.container-right {
    @apply flex-1 ml-24px;
}

.base-info-title {
    @apply flex items-center p-y-10px p-x-15px text-15px text-#294E77 bg-#E6F2FF rd-t-6px;
}

.info-icon {
    @apply ml-4px w-20px h-20px;
}

.base-info {
    @apply flex justify-between mt-24px;
}

.base-info-item {
    @apply box-border p-x-16px;

    &:first-child {
        @apply w-26% b-r-1 b-r-solid b-#E8E8E8;
    }

    &:last-child {
        @apply w-26% text-right b-l-1 b-l-solid b-#E8E8E8;
    }
}

.base-info-type {
    @apply text-14px text-#868B94;
}

.base-info-text {
    @apply mt-4px text-14px text-#001832;
}

.base-info-link {
    @apply text-#0D82FF cursor-pointer;
}

.report-time {
    @apply text-18px text-#001832;
}

.report-hospital {
    @apply mt-38px text-38px text-#001832 text-center;
}

.report-title {
    @apply mt-43px mb-8px text-20px text-#001832 text-center;
}

.report-info {
    @apply p-24px b-t-2 b-t-solid b-#7F8B98;
}

.report-row {
    @apply flex justify-between mt-26px;
}

.report-label,
.report-value {
    @apply text-16px;
}

.report-label {
    @apply text-#001832;
}

.report-value {
    @apply text-#A4ACB5 lh-26px;
}

.write-report {
    @apply b-1 b-solid b-#868B94;
}

.report-btns {
    @apply mt-16px text-right;
}

.report-footer {
    @apply flex justify-between mt-32px p-y-24px p-x-24px b-t-2 b-t-solid b-#7F8B98;
}

.consultation-member-title {
    @apply text-16px text-#001832;
}

.consultation-member-text {
    @apply text-#6E7B8A;
}
</style>
