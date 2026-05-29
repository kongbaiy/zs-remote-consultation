<template>
    <div class="dialog-container">
        <el-dialog
            v-model="dialogVisible"
            title="查看专家"
            width="60%"
            class="dialog-extends"
        >
            <div class="dialog-content">
                <div class="expert-info-box">
                    <img :src="avatar" alt="" class="expert-avatar">
                    <div class="expert-info">
                        <p class="expert-name">
                            <span class="mr-8px">{{ name }}</span> <span class="expert-title-tag">{{ title }}</span>
                        </p>
                        <p class="expert-text">
                            <span class="mr-8px">{{ hospital }}</span> <span class="expert-tag">{{ hospitalLevel }}</span><span class="ml-16px">{{ department }}</span>
                        </p>
                    </div>
                </div>

                <el-divider />

                <p class="expert-description-title">
                    简介
                </p>
                <p class="expert-description-text">
                    {{ intro || '--' }}
                </p>

                <p class="expert-description-title">
                    擅长
                </p>
                <p class="expert-description-text">
                    {{ adept || '--' }}
                </p>
            </div>
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
interface Props {
    avatar?: string
    name?: string
    title?: string
    hospital?: string
    hospitalLevel?: string
    department?: string
    intro?: string
    adept?: string
}

defineProps<Props>()
const dialogVisible = defineModel<boolean>()
</script>

<style lang="scss" scoped>
.dialog-container :deep(.dialog-extends) {
    @apply min-w-1000px rd-16px;

    background: url("@/assets/images/modal_bg.webp") #fff no-repeat top center/100% 152px;

    .el-dialog__title {
        @apply text-#0d82ff;
    }
}

.dialog-content {
    @apply mt-72px m-x-32px;
}

.expert-info-box {
    @apply flex items-center;
}

.expert-avatar {
    @apply w-96px h-96px rd-50%;
}

.expert-info {
    @apply ml-16px;
}

.expert-name {
    @apply flex items-center text-24px fw-bold text-#001832;
}

.expert-title-tag {
    @apply p-x-6px h-21px text-15px text-#00B597 lh-21px bg-[rgba(197,236,232,0.3)] rd-2px;
}

.expert-text {
    @apply flex items-center mt-11px text-15px text-#001832;
}

.expert-tag {
    @apply p-x-3px text-10px lh-14px text-#B68400 bg-[rgba(182,132,0,0.3)] rd-2px;
}

.expert-description-title {
    @apply mt-24px text-14px fw-600 text-#0D82FF;
}

.expert-description-text {
    @apply mt-8px text-14px text-#001832;
}
</style>
