<template>
    <div class="selected-list">
        <div class="selected-list-item">
            <img :src="avatar" alt="" class="expert-hospital-icon">
            {{ hospitalName }}-{{ deptName }}-{{ name }}
            <el-icon class="selected-list-delete" @click="emits('delete')">
                <ep-circle-close-filled />
            </el-icon>
        </div>
    </div>
</template>

<script lang="ts" setup>
interface Props {
    name?: string
    avatar?: string
    hospitalName?: string
    deptName?: string
    active?: boolean
}

defineProps<Props>()
const emits = defineEmits(['delete'])
</script>

<style lang="scss" scoped>
.selected-list {
    @apply inline-flex w-fit mr-24px;
}

.selected-list-item {
    @apply flex items-center p-y-10px p-x-8px text-14px text-#001832 lh-14px bg-#E8F2FD rd-20px;
}

.expert-hospital-icon {
    @apply mr-3px w-20px h-20px;
}

.selected-list-delete {
    @apply mt-3px ml-3px text-14px text-#0D82FF cursor-pointer;
}
</style>
