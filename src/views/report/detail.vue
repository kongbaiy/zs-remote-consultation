<template>
    <report v-loading="loading" type="view" :data="reportInfo" :pk="pk" />
</template>

<script lang="ts" setup>
import { getConsultationInfo } from '@/api'

import Report from './component/report.vue'

const route = useRoute()

const pk = route.query.pk as string

const reportInfo = ref<any>({})
const loading = ref<boolean>(false)

sendGetConsultationInfo()

async function sendGetConsultationInfo() {
   try {
        loading.value = true
        const { data } = await getConsultationInfo(pk)

        reportInfo.value = data
   } finally {
        loading.value = false
   }
}
</script>

<style>
.el-scrollbar:has(.report-container) {
    background-color: #f4f9fd;
}
</style>

<style lang="scss" scoped>
.report-container {
    @apply m-auto p-24px w-595px min-h-842px bg-white;
}
</style>
