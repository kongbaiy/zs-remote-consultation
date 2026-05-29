<template>
    <slot name="left" :file-list="uploadFileList" />

    <el-upload
        ref="uploadRef"
        v-bind="$attrs"
        :before-upload="onBeforeUpdate"
        :http-request="request"
        :on-success="handleUploadSuccess"
        :on-error="handleUploadError"
        :on-remove="handleUploadRemove"
        :on-exceed="onUploadExceed"
    >
        <el-button type="primary">
            上传
        </el-button>

        <template v-for="(_, name) in $slots" #[name]="slotData">
            <slot :name="name" v-bind="(slotData as Record<any, any>) || {}" />
        </template>
    </el-upload>
    <span class="ml-3 text-xs text-gray-300">
        支持PDF、JPG、PNG格式，大小不超过10M
    </span>

    <slot name="right" :file-list="uploadFileList" />
</template>

<script lang="ts" setup>
import { uploadFile } from '@/api'

import { genFileId, type UploadInstance, type UploadRawFile, type UploadRequestHandler, type UploadUserFile } from 'element-plus'

interface Props {
    request?: UploadRequestHandler
    responseFilter?: (fileList: any[]) => any
    [key: string]: any
}

const props = withDefaults(defineProps<Props>(), {
    request: uploadFile,
})
const model = defineModel('modelValue')

const uploadRef = ref<UploadInstance>()
const uploadFileList = ref<UploadUserFile[]>([])

function onBeforeUpdate(rawFile: UploadRawFile) {
    if (rawFile.size > 10 * 1024 * 1024) {
        ElMessage.error('文件大小不能超过10M')
        return false
    }
    return true
}

function handleUploadSuccess(_response: any, _file: UploadUserFile, fileList: UploadUserFile[]) {
    const { responseFilter } = props
    const newFileList = responseFilter?.(fileList)

    model.value = newFileList || fileList
    uploadFileList.value = fileList
    ElMessage.success('文件上传成功')
}

function handleUploadError() {
    ElMessage.error('文件上传失败')
}

function handleUploadRemove(_file: UploadUserFile, fileList: UploadUserFile[]) {
    const { responseFilter } = props

    if (typeof responseFilter === 'function') {
        const newFileList = responseFilter?.(fileList)
        model.value = newFileList || ''

        return
    }

    model.value = fileList
    uploadFileList.value = fileList
}

function onUploadExceed(files: UploadUserFile[]) {
    const { limit = 0 } = props

    if (limit > 1) {
        ElMessage.warning(`最大上传文件数量不能超过${limit}个`)
    } else {
        const file = files[0] as UploadRawFile

        uploadRef.value!.clearFiles()
        file.uid = genFileId()
        uploadRef.value!.handleStart(file)
        uploadRef.value!.submit()
    }
}
</script>
