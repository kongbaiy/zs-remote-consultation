<template>
    <div class="info-upload-container">
        <el-dialog
            v-model="dialogVisible"
            title="资料上传"
            width="646"
            class="info"
        >
            <el-form ref="formRef" :model="formData" :rules="formRules">
                <el-form-item prop="fileType" required>
                    <options v-model="formData.fileType" :data="infoOptions" />
                </el-form-item>

                <el-form-item label="资料说明" label-position="top">
                    <el-input
                        v-model="formData.materialDesc"
                        type="textarea"
                        placeholder="请输入其他说明"
                        :rows="3"
                        :maxlength="500"
                        show-word-limit
                    />
                </el-form-item>

                <el-form-item label="附件" prop="fileUrl">
                    <upload-file
                        :response-filter="uploadFileResponseFilter"
                        :limit="1"
                    />
                </el-form-item>

                <div class="flex items-center justify-center mt-78px">
                    <el-button @click="dialogVisible = false">
                        取消
                    </el-button>
                    <el-button type="primary" @click="handleSubmit(formRef)">
                        确定
                    </el-button>
                </div>
            </el-form>
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
import { saveMaterial } from '@/api'
import type { FormInstance, UploadUserFile } from 'element-plus'
import options from '../../component/options.vue'

import uploadFile from '../../component/upload-file.vue'

interface Props {
    pk: string
}
const props = defineProps<Props>()
const emits = defineEmits(['success'])

const dialogVisible = defineModel<boolean>()
const infoOptions = [
    { label: '检查资料', value: 0 },
    { label: '检验资料', value: 1 },
    { label: '电子病历', value: 2 },
]

const formRef = ref<FormInstance>()
const formData = reactive<any>({
    fileSource: 0,
})

const formRules = {
    fileType: [
        { required: true, message: '请选择资料类型', trigger: 'change' },
    ],
    fileUrl: [
        { required: true, message: '请上传附件', trigger: 'change' },
    ],
}

async function handleSubmit(formEl: FormInstance | undefined) {
    if (!formEl) return

    await formEl.validate((valid) => {
       if (valid) {
            sendSaveMaterial({
                consultPk: props.pk,
                ...formData,
            })
        }
    })
}

function uploadFileResponseFilter(fileList: UploadUserFile[]) {
    if (!fileList || fileList.length === 0) return undefined

    const { name, size, response } = fileList[0] as any

    formData.fileName = name
    formData.fileSize = size
    formData.fileUrl = response.data?.data

    return response.data?.data
}

async function sendSaveMaterial(params: any) {
    try {
        await saveMaterial(params)
        dialogVisible.value = false
        emits('success')
    } catch {
        ElMessage.error('保存资料失败')
    }
}
</script>

<style lang="scss" scoped>
.info-upload-container :deep(.info) {
    @apply rd-16px;

    background: url("@/assets/images/modal_bg.webp") #fff no-repeat top center/100% 152px;

    .el-dialog__title {
        @apply text-#0D82FF;
    }
}
</style>
