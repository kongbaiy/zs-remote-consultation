<template>
    <div class="flex items-center">
        <el-button type="primary" @click="infoDialogVisible = true">
            上传文件
        </el-button>
        <span class="ml-3 mt--8px text-xs text-gray-300">
            文件上传且单个文件大小不超过 10M！
        </span>
    </div>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-30px">
        <el-table-column type="index" label="序号" width="60" />

        <el-table-column label="文件类型">
            <template #default="{ row }">
                <el-tag size="small" :type="getTagType(fileType[row.fileType])">
                    {{ fileType[row.fileType]?.toLocaleUpperCase() }}
                </el-tag>
            </template>
        </el-table-column>

        <el-table-column label="文件名称" prop="fileName" />

        <el-table-column label="资料说明" prop="description" />

        <el-table-column label="文件大小" prop="fileSize">
            <template #default="{ row }">
                {{ row.fileSize }}M
            </template>
        </el-table-column>

        <el-table-column label="上传时间" prop="uploadTime" />

        <el-table-column label="操作" width="140">
            <template #default="{ row }">
                <el-link type="primary" :href="row.fileUrl" target="_blank">
                    查看
                </el-link>
                <el-button type="primary" link @click="blobDownload(row.fileUrl, row.fileName)">
                    下载
                </el-button>
                <el-button type="danger" link @click="handleDelete(row.pk)">
                    删除
                </el-button>
            </template>
        </el-table-column>
    </zs-table>

    <info-upload
        v-if="infoDialogVisible"
        v-model="infoDialogVisible"
        :pk="pk"
        @success="sendGetMaterials"
    />
</template>

<script lang="ts" setup>
import { deleteMaterials, getMaterials } from '@/api'
import { blobDownload } from '@/api/common'
import { fileType } from '@/maps'

import { useDeleteConfirm } from '@packages/hooks'

import type { EpPropMergeType } from 'element-plus/es/utils/index.mjs'
import InfoUpload from './info-upload.vue'

interface Props {
    pk: string
}

const props = defineProps<Props>()

const tableLoading = ref<boolean>(false)
const tableData = ref<any[]>([])
const infoDialogVisible = ref<boolean>(false)

const tagType: Record<string, EpPropMergeType<StringConstructor, 'success' | 'primary' | 'danger' | 'info' | 'warning', unknown> | undefined> = {
    image: 'success',
    pdf: 'primary',
    doc: 'primary',
   xls: 'success',
   ppt: 'danger',
   txt: 'info',
    zip: 'warning',
    dicom: 'info',
    unknown: 'warning',
}

sendGetMaterials()

const handleDelete = useDeleteConfirm(sendDeleteMaterials)

function getTagType(fileType: string) {
    return tagType[fileType]
}
// // 返回的是 MB，转换为字节
// function getFileSize(value: number) {
//     return formatFileSize(value * 1024 * 1024)
// }

// function formatFileSize(size: number) {
//   if (!size) return '0 B'

//   const units = ['B', 'KB', 'MB', 'GB']
//   let index = 0
//   let fileSize = size

//   while (fileSize >= 1024 && index < units.length - 1) {
//     fileSize /= 1024
//     index++
//   }

//   return `${fileSize.toFixed(1)} ${units[index]}`
// }

async function sendGetMaterials() {
   try {
        tableLoading.value = true

        const { data } = await getMaterials({
            pk: props.pk,
            fileSource: 0,
        })
        tableData.value = data
   } finally {
        tableLoading.value = false
   }
}

async function sendDeleteMaterials(pk: string) {
    await deleteMaterials(pk)
    sendGetMaterials()
}
</script>
