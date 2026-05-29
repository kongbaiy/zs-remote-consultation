<template>
    <div class="card-container">
        <div :class="`card-header card__${type}`">
            <p class="card-date">
                <span class="fw-400">今天</span>
                {{ hoursFormat(data.consultStartTime) }} - {{ hoursFormat(data.consultEndTime) }}
            </p>
            <div class="card-status card-status__primary">
                待会诊
            </div>
        </div>
        <div class="card-main">
            <p class="card-tag">
                会诊单号：{{ data.pk }}
            </p>

            <p class="card-label">
                患者
            </p>
            <p class="card-text">
                <span class="text-#001832">{{ data.consultationPatient.patientName }}</span>
                <span class="ml-26px text-#001832">{{ genderMap[data.consultationPatient.gender] }}</span>
                <span class="ml-26px">病历号：{{ data.consultationPatient.medicalRecordNo }}</span>
            </p>
            <!-- <p class="card-text">
                身份证号：321283198402021239
            </p> -->

            <p class="card-label">
                发起
            </p>
            <div class="card-text">
                <p class="min-w-200px">
                    今天 {{ data.createTime }}
                </p>
                <p v-if="data.consultMethod === 0" class="card-video-type">
                    <img src="@/assets/images/icon/video_icon.png" alt="" class="card-video-icon">视频会诊
                </p>
                <p v-else-if="data.consultMethod === 1" class="card-video-type">
                    <img src="@/assets/images/icon/no_video_icon.png" alt="" class="card-video-icon">视频会诊
                </p>
            </div>

            <p class="card-label">
                受邀
            </p>
            <p class="card-text">
                <img src="@/assets/images/icon/video_icon.png" alt="" class="card-hospital-icon">
                <span class="max-w-130px text-truncate" title="成都市双流区第一人民医院">{{ data.consultationExperts[0]?.expertOrgName }}</span>
                <span class="card-hospital-tag">三甲</span>
                <span class="ml-24px">{{ data.consultationExperts[0]?.expertDept }}</span>
            </p>
            <div class="card-avatars">
                <img
                    v-for="item in data.consultationExperts"
                    :key="item.careerCode"
                    :src="`${user.domainName}/${item.expertAvatar}`"
                    alt=""
                    class="card-avatar"
                >
            </div>
            <p v-if="data.consultFee" class="card-text">
                会诊费用：{{ data.consultFee }}元
            </p>
        </div>
        <div class="card-footer">
            <slot name="footer" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useUserStore } from '@packages/stores'

interface Props {
    type: 'success' | 'wait'
    data: any
}

defineProps<Props>()

const user = useUserStore()

const genderMap: Record<number, string> = {
    1: '男',
    0: '女',
}

function hoursFormat(time: string) {
    return time?.split(/\s/)[1]
}
</script>

<style lang="scss" scoped>
.card-container {
    @apply overflow-hidden b-1 b-solid b-#E8E8E8 bg-#FAFBFD rd-8px;
}

.card-header {
    @apply flex items-center justify-between p-x-15px h-40px;
}

.card-date {
    @apply text-18px font-bold;

    span {
        @apply mr-8px text-12px;
    }
}

.card-status {
    @apply p-x-6px h-22px text-14px lh-22px rd-4px;
}

.card__wait {
    color: #0d82ff;
    background: linear-gradient(270deg, #fafbfd 0%, #e6f2ff 100%);

    .card-status {
        @apply text-#0D82FF bg-#C6E1FE;
    }
}

.card__success {
    color: #0d82ff;
    background: linear-gradient(270deg, #fafbfd 0%, #e6f2ff 100%);

    .card-status {
        @apply text-#fff bg-#0D82FF;
    }
}

.card-main {
    @apply p-x-15px p-y-16px min-h-301px;
}

.card-tag {
    @apply inline-block p-x-7px text-14px text-#0D82FF bg-#E8F2FD rd-11px;
}

.card-label {
    @apply text-12px text-#868B94 mt-8px;
}

.card-text {
    @apply flex items-center mt-4px text-14px text-#6C7989;
}

.card-video-type {
    @apply inline-flex items-center text-#0D82FF;
}

.card-video-icon {
    @apply mr-4px w-15px h-10px;
}

.card-hospital-icon {
    @apply mr-4px w-20px h-20px object-contain;
}

.card-avatars {
    @apply flex mt-8px;
}

.card-hospital-tag {
    @apply ml-6px p-x-3px text-10px text-#B68400 bg-#FFEAB2 rd-2px;
}

.card-avatar {
    @apply mr-10px w-38px h-38px rd-50%;
}

.card-footer {
    @apply m-x-16px p-y-16px b-2 b-t-solid b-#F0F1F2;
}
</style>
