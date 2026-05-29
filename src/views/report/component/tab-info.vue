<template>
    <div class="tab-info">
        <div
            v-for="(item, index) in tabInfo"
            :key="index"
            class="tab-info-item"
            :class="{ 'tab-info-item__active': activeTabInfoIndex === index }"
            @click="handleTabInfo(index)"
        >
            {{ item.name }}
        </div>
    </div>

    <div v-show="activeTabInfoIndex === 0" class="tab-content">
        <p class="tab-content-title">
            初步诊断
        </p>
        <p class="tab-content-text">
            {{ content(data.clinicalJsonStr?.preliminaryDiagnosis) }}
        </p>

        <p class="tab-content-title">
            患者主诉
        </p>
        <p class="tab-content-text">
            {{ content(data.clinicalJsonStr?.patientComplaint) }}
        </p>

        <p class="tab-content-title">
            现病史
        </p>
        <p class="tab-content-text">
            {{ content(data.clinicalJsonStr?.presentIllness) }}
        </p>

        <p class="tab-content-title">
            既往史
        </p>
        <p class="tab-content-text">
            {{ content(data.clinicalJsonStr?.pastHistory) }}
        </p>

        <p class="tab-content-title">
            过敏史
        </p>
        <p class="tab-content-text">
            <span v-for="(item, index) in content(data.clinicalJsonStr?.allergyHistory)" :key="index">
                {{ allergy[item] }}&nbsp;&nbsp;
            </span>
        </p>

        <p class="tab-content-title">
            其他说明
        </p>
        <p class="tab-content-text">
            {{ content(data.clinicalJsonStr?.otherDescription) }}
        </p>
    </div>

    <div v-show="activeTabInfoIndex === 1" class="tab-content">
        <el-table :data="data.consultationMaterials" class="mt-33px w-full" border>
            <el-table-column prop="fileName" label="名称" />
            <el-table-column prop="materialDesc" label="说明" />
            <el-table-column prop="uploadTime" label="上传时间" />
            <el-table-column label="操作" align="center" width="160">
                <template #default="{ row }">
                    <el-link :href="row?.fileUrl" target="_blank" type="primary">
                        查看
                    </el-link>
                    <el-link type="primary" :href="row?.fileUrl" target="_blank">
                        下载
                    </el-link>
                    <el-button v-if="data.isInvitedParty" type="danger" link @click="handleDelete(row.pk)">
                        删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script lang="ts" setup>
import { deleteMaterials } from '@/api'

import { ElMessage, ElMessageBox } from 'element-plus'

interface Props {
    data: any
    pk: string
}

defineProps<Props>()
const emits = defineEmits(['deleteSuccess'])

const tabInfo = [
    { name: '临床信息' },
    { name: '病历资料' },
]
const allergy: Record<string, string> = {
    none: '无过敏史',
    drug: '药物过敏',
    food: '食物过敏',
    environment: '环境过敏',
    other: '其他过敏',
}
const activeTabInfoIndex = ref<number>(0)

function handleTabInfo(index: number) {
    activeTabInfoIndex.value = index
}

function handleDelete(pk: string) {
    ElMessageBox.confirm('确定要删除吗', '提示', {
      type: 'warning',
    }).then(() => {
        sendDeleteMaterials(pk)
    }).catch(() => {

    })
}

function content(data: any) {
    return data || '--'
}

async function sendDeleteMaterials(pk: string) {
    try {
        await deleteMaterials(pk)
        emits('deleteSuccess')
    } catch {
        ElMessage({
            type: 'warning',
            message: '删除失败，请稍后重试',
        })
    }
}
</script>

<style lang="scss" scoped>
.tab-info {
    @apply flex items-center mt-28px p-x-1px bg-#E6F2FF rd-t-6px;
}

.tab-info-item {
    @apply p-y-10px p-x-24px rd-t-6px cursor-pointer;
}

.tab-info-item__active {
    @apply b-b-2 b-b-solid b-#0D82FF bg-white;
}

.tab-content-title {
    @apply mt-16px text-14px text-#001832;
}

.tab-content-text {
    @apply mt-12px text-14px text-[rgba(0,24,50,0.6)];
}
</style>
