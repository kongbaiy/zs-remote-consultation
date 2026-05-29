<template>
    <el-row>
        <el-col :span="24">
            <el-form-item
                label="初步诊断"
            >
                <el-input
                    v-model="form.consultationPatient.clinicalJson.preliminaryDiagnosis"
                    type="textarea"
                    placeholder="请输入初步诊断"
                    :rows="3"
                    :maxlength="500"
                    show-word-limit
                    class="form-textarea"
                />
            </el-form-item>
        </el-col>

        <el-col :span="24">
            <el-form-item
                label="患者主诉"
            >
                <el-input
                    v-model="form.consultationPatient.clinicalJson.patientComplaint"
                    type="textarea"
                    placeholder="请输入患者主诉"
                    :rows="3"
                    :maxlength="500"
                    show-word-limit
                    class="form-textarea"
                />
            </el-form-item>
        </el-col>

        <el-col :span="24">
            <el-form-item
                label="现 病 史"
            >
                <el-input
                    v-model="form.consultationPatient.clinicalJson.presentIllness"
                    type="textarea"
                    placeholder="请输入现病史"
                    :rows="3"
                    :maxlength="500"
                    show-word-limit
                    class="form-textarea"
                />
            </el-form-item>
        </el-col>

        <el-col :span="24">
            <el-form-item
                label="既 往 史"
            >
                <el-input
                    v-model="form.consultationPatient.clinicalJson.pastHistory"
                    type="textarea"
                    placeholder="请输入既 往 史"
                    :rows="3"
                    :maxlength="500"
                    show-word-limit
                    class="form-textarea"
                />
            </el-form-item>
        </el-col>

        <el-col :span="24">
            <el-form-item
                label="过 敏 史"
            >
                <options v-model="form.consultationPatient.clinicalJson.allergyHistory" :data="allergies" multiple />
            </el-form-item>
        </el-col>

        <el-col :span="24">
            <el-form-item
                label="其他说明"
            >
                <el-input
                    v-model="form.consultationPatient.clinicalJson.otherDescription"
                    type="textarea"
                    placeholder="请输入其他说明"
                    :rows="3"
                    :maxlength="500"
                    show-word-limit
                />
            </el-form-item>
        </el-col>
    </el-row>
</template>

<script lang="ts" setup>
import Options from '../../component/options.vue'

const form = defineModel<any>('model', {
    default: {
        consultationPatient: {
            clinicalJson: {},
        },
    },
})

const allergies = [
    { label: '无过敏史', value: 'none' },
    { label: '药物过敏', value: 'drug' },
    { label: '食物过敏', value: 'food' },
    { label: '环境过敏', value: 'environment' },
    { label: '其他过敏', value: 'other' },
]
</script>
