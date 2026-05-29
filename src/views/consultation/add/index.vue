<template>
    <el-form ref="form" :model="formData" :rules="formRules" class="form" label-width="80px" label-position="left">
        <module title="受邀方信息">
            <el-row :gutter="20">
                <el-col :span="6">
                    <el-form-item label="会诊类型" prop="consultType" required>
                        <options v-model="formData.consultType" :data="consultType" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="会诊方式" prop="consultMethod" required>
                        <options v-model="formData.consultMethod" :data="consultMethod" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="远程控制" prop="productionFk" required>
                        <el-select
                            v-model="formData.productionFk"
                            filterable
                            clearable
                        >
                            <el-option
                                v-for="item in productionList"
                                :key="item.value"
                                :label="item.productAlias"
                                :value="item.pk"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="是否录制会诊" label-width="auto" prop="needRecord" required>
                        <el-radio-group v-model="formData.needRecord" fill="#0D82FF">
                            <el-radio-button label="是" :value="1" />
                            <el-radio-button label="否" :value="0" />
                        </el-radio-group>
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="会诊时间" prop="consultStartTime" required>
                        <el-popover
                            trigger="click"
                            placement="right"
                            :width="610"
                            :visible="consultTimeVisible"
                        >
                            <template #reference>
                                <div>
                                    <el-button @click="consultTimeVisible = true">
                                        {{ consultTime || '请选择会诊时间' }}
                                    </el-button>

                                    <span v-if="scheduleDay > 0" class="schedule-day">+{{ scheduleDay }}天 </span>
                                </div>
                            </template>

                            <template #default>
                                <schedule
                                    :selected-first="selectedFirst"
                                    :auto-select-first="true"
                                    :pk="consultPk"
                                    @confirm="handleScheduleConfirm"
                                    @cancel="consultTimeVisible = false"
                                />
                            </template>
                        </el-popover>
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="是否允许调整会诊时间" label-width="auto">
                        <el-radio-group v-model="formData.adjustableFlag" fill="#0D82FF">
                            <el-radio-button label="是" :value="1" />
                            <el-radio-button label="否" :value="0" />
                        </el-radio-group>
                    </el-form-item>
                </el-col>

                <el-col :span="24">
                    <el-form-item label="会诊说明" class="w-full" prop="consultDesc" required>
                        <el-input
                            v-model="formData.consultDesc"
                            type="textarea"
                            :rows="3"
                            :maxlength="500"
                            show-word-limit
                        />
                    </el-form-item>
                </el-col>

                <el-col :span="24">
                    <el-form-item label="会诊专家" prop="consultationExperts" required>
                        <el-button type="primary" @click="expertVisible = true">
                            选择受邀方
                        </el-button>
                        <el-scrollbar class="selected-expert-scrollbar">
                            <div class="ml-20px">
                                <template v-for="(item, _index) in formData.consultationExperts" :key="_index">
                                    <expert-tag
                                        :name="item.name"
                                        :avatar="`${user.domainName}/${item.avatar}`"
                                        :dept-name="item.deptName"
                                        :hospital-name="item.hospitalName"
                                        @delete="handleExpertTagDelete(item.pk)"
                                    />
                                </template>
                            </div>
                        </el-scrollbar>
                    </el-form-item>
                </el-col>

                <!-- <el-col :span="24">
                    <el-divider />
                    <el-form-item label="会诊费用">
                        128
                    </el-form-item>
                </el-col> -->
            </el-row>
        </module>

        <module title="患者信息">
            <el-row :gutter="20">
                <el-col :span="6">
                    <el-form-item label="患者姓名" prop="consultationPatient.patientName" required>
                        <el-input v-model="formData.consultationPatient.patientName" type="text" placeholder="请输入患者姓名" maxlength="20" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="身份证号" prop="consultationPatient.idCardNo" required>
                        <el-input v-model="formData.consultationPatient.idCardNo" type="text" placeholder="请输入身份证号" maxlength="20" />
                    </el-form-item>
                </el-col>

                <el-col :xs="4" :span="6">
                    <el-form-item label="病历号" prop="consultationPatient.medicalRecordNo" required>
                        <el-input v-model="formData.consultationPatient.medicalRecordNo" type="text" placeholder="请输入病历号" maxlength="30" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="出生日期">
                        <el-date-picker
                            v-model="formData.consultationPatient.birthDate"
                            type="date"
                            placeholder="出生日期"
                            format="YYYY-MM-DD"
                            value-format="YYYY-MM-DD"
                            :disabled-date="(date: Date) => date > new Date()"
                        />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="患者ID">
                        <el-input v-model="formData.consultationPatient.patientId" placeholder="请输入患者ID" maxlength="20" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="性别" prop="consultationPatient.gender" required>
                        <options v-model="formData.consultationPatient.gender" :data="gender" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="类型" class="admission-type-box" prop="consultationPatient.admissionType" required>
                        <options v-model="formData.consultationPatient.admissionType" :data="admissionType" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="手机号" class="w-full">
                        <el-input v-model="formData.consultationPatient.mobile" type="tel" placeholder="请输入手机号" maxlength="11" />
                    </el-form-item>
                </el-col>

                <el-col :span="6">
                    <el-form-item label="联系地址">
                        <el-input v-model="formData.consultationPatient.contactAddress" type="text" placeholder="请输入联系地址" maxlength="30" />
                    </el-form-item>
                </el-col>

                <el-col :span="24">
                    <el-form-item label="知情同意书" label-width="auto">
                        <upload-file
                            v-model="formData.consultationPatient.consentUrl"
                            :show-file-list="false"
                            :response-filter="uploadFileResponseFilter"
                            :limit="1"
                        >
                            <template #right="{ fileList }">
                                <el-text
                                    v-for="(item, index) in fileList"
                                    :key="index"
                                    type="primary"
                                    class="mt--2px! ml-20px! cursor-pointer"
                                    @click="handleUrlListPush(formData.consultationPatient.consentUrl)"
                                >
                                    {{ item.name }}
                                </el-text>
                            </template>
                        </upload-file>
                    </el-form-item>
                </el-col>

                <el-col :span="24">
                    <el-form-item label="院内申请单" label-width="auto">
                        <upload-file
                            v-model="formData.consultationPatient.internalForm"
                            :show-file-list="false"
                            :response-filter="uploadFileResponseFilter"
                            :limit="1"
                        >
                            <template #right="{ fileList }">
                                <el-text
                                    v-for="(item, index) in fileList"
                                    :key="index"
                                    type="primary"
                                    class="mt--2px! ml-20px! cursor-pointer"
                                    @click="handleUrlListPush(formData.consultationPatient.internalForm)"
                                >
                                    {{ item.name }}
                                </el-text>
                            </template>
                        </upload-file>
                    </el-form-item>
                </el-col>
            </el-row>
        </module>

        <module v-model="tabsValue" type="tabs" :tabs="tabs">
            <clinic-info v-if="tabsValue === 0" :model="formData" />
            <medical-records v-if="tabsValue === 1" :pk="consultPk!" />
        </module>

        <div class="submit-box">
            <el-form-item class="agreement-box" prop="agreement" required>
                <el-radio-group v-model="formData.agreement">
                    <el-radio :value="true">
                        已阅读并同意
                    </el-radio>
                </el-radio-group>
                <el-link type="primary" href="《远程医疗服务平台会诊协议》" target="_blank">
                    《远程医疗服务平台会诊协议》
                </el-link>
            </el-form-item>
            <el-button type="primary" @click="handleSubmit">
                提交
            </el-button>
            <el-button @click="handleSubmit">
                保存
            </el-button>
        </div>
    </el-form>

    <expert
        v-if="expertVisible"
        v-model:visible="expertVisible"
        v-model="formData.consultationExperts"
    />

    <el-image-viewer
        v-if="imageViewerVisible"
        :url-list="urlList"
        show-progress
        @close="handleImageViewerClose"
    />
</template>

<script lang="ts" setup>
import { getConsultationPk, getProductionList, initiateConsultation, judgeExpertTime, updateStatus } from '@/api'
import { CONSULT_STATUS } from '@/enums'
import { useUserStore } from '@packages/stores'
import { useRouter } from 'vue-router'

import type { FormRules, UploadUserFile } from 'element-plus'
import Module from '../component/module.vue'
import Options from '../component/options.vue'
import schedule from '../component/schedule.vue'
import uploadFile from '../component/upload-file.vue'
import ClinicInfo from './component/clinic-info.vue'
import expert from './component/expert.vue'
import ExpertTag from './component/expert-tag.vue'
import MedicalRecords from './component/medical-records.vue'

const router = useRouter()
const user = useUserStore()

const consultType = [
    { label: '普通会诊', value: 0 },
    { label: '急诊会诊', value: 1 },
]
const consultMethod = [
    { label: '视频会诊', value: 0 },
    { label: '非视频会诊', value: 1 },
]
const tabs = [
    { label: '临床信息', value: 0 },
    { label: '病历资料', value: 1 },
]
const gender = [
    { label: '男', value: 2 },
    { label: '女', value: 1 },
    { label: '未知', value: 0 },
]
const admissionType = [
    { label: '住院', value: 0 },
    { label: '门诊', value: 1 },
    { label: '急症', value: 2 },
    { label: '其他', value: 3 },
]
const urlParams = new URLSearchParams(window.location.search)
const oldConsultPk = urlParams.get('consultPk')

const consultPk = ref<string>(oldConsultPk || '')
const form = ref()
const formData = reactive<any>({
    consultationPatient: {
        clinicalJson: {},
    },
})
const productionList = ref<any[]>([])
const expertVisible = ref<boolean>(false)
const tabsValue = ref<number>(0)
const selectedFirst = ref<boolean>(false)
const consultTimeVisible = ref<boolean>(false)
const scheduleDay = ref<number>(0)
const imageViewerVisible = ref<boolean>(false)
const urlList = ref<any[]>([])

const formRules: FormRules = {
    'consultType': [{ required: true, message: '请选择会诊类型', trigger: 'change' }],
    'consultMethod': [{ required: true, message: '请选择会诊方式', trigger: 'change' }],
    'productionFk': [{ required: true, message: '请选择远程控制', trigger: 'change' }],
    'needRecord': [{ required: true, message: '请选择是否录制会诊', trigger: 'change' }],
    'consultStartTime': [{ required: true, message: '请选择会诊时间', trigger: 'change' }],
    'consultEndTime': [{ required: true, message: '请选择会诊时间', trigger: 'change' }],
    'consultDesc': [{ required: true, message: '请输入会诊说明', trigger: 'blur' }],
    'consultationExperts': [{ type: 'array', required: true, min: 1, message: '请至少选择一位会诊专家', trigger: 'change' }],
    'consultationPatient.patientName': [{ required: true, message: '请输入患者姓名', trigger: 'blur' }],
    'consultationPatient.idCardNo': [{ required: true, message: '请输入患者姓名', trigger: 'blur' }],
    'consultationPatient.medicalRecordNo': [{ required: true, message: '请输入患者姓名', trigger: 'blur' }],
    'consultationPatient.gender': [{ required: true, message: '请输入患者姓名', trigger: 'blur' }],
    'consultationPatient.admissionType': [{ required: true, message: '请输入患者姓名', trigger: 'blur' }],
    'agreement': [{ type: 'enum', enum: [true], required: true, message: '请同意会诊协议', trigger: 'change' }],
}

const consultTime = computed(() => {
    if (formData.consultStartTime && formData.consultEndTime)
    return `${formData.consultStartTime}-${formData.consultEndTime?.split(/\s/)[1]}`

    return undefined
})

watch(() => [formData.consultStartTime, formData.consultEndTime, formData.consultationExperts], () => {
    const userCodes = formData.consultationExperts?.map((item: any) => ({
        userCode: item.userCode,
        userName: item.name,
    })) || []

     if (userCodes.length === 0 || !formData.consultStartTime || !formData.consultEndTime) return

     sendJudgeExpertTime({
        userCodes,
        startTime: formData.consultStartTime,
        endTime: formData.consultEndTime,
    })
})

if (!oldConsultPk) sendGetConsultationPk()
sendGetProductionList()

function handleScheduleConfirm(time: any) {
    const [startTime, endTime] = time.timeArr

    if (startTime && endTime) {
        const startDate = new Date(startTime.date)
        const endDate = new Date(endTime.date)
        const dayDiff = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))

        scheduleDay.value = dayDiff
    } else {
        scheduleDay.value = 0
    }

    formData.consultStartTime = time.startTimeStr
    formData.consultEndTime = time.endTimeStr
}

function handleExpertTagDelete(id: string) {
    for (let i = 0; i < formData.consultationExperts.length; i++) {
        if (formData.consultationExperts[i].pk === id) {
            formData.consultationExperts.splice(i, 1)
            break
        }
    }
}

function handleUrlListPush(url: string) {
    urlList.value.push(url)
    imageViewerVisible.value = true
}

function handleImageViewerClose() {
    urlList.value = []
    imageViewerVisible.value = false
}

function handleSubmit() {
    form.value.validate((valid: boolean) => {
        if (valid) {
            const consultationExperts = formData.consultationExperts.map((item: any) => ({
                ...item,
                consultPk: consultPk.value,
                expertName: item.name,
                expertCode: item.userCode,
                expertAvatar: item.avatar,
                expertDept: item.deptName,
                expertDeptCode: item.deptCode,
                expertOrgCode: item.orgCode,
                expertOrgName: item.hospitalName,
                expertTitle: item.careerCodeLabel,
            }))
            const consultationPatient = {
                ...formData.consultationPatient,
                consultPk: consultPk.value,
            }

            if (Reflect.ownKeys(consultationPatient.clinicalJson).length === 0)
            delete consultationPatient.clinicalJson

            sendInitiateConsultation({
                ...formData,
                consultationExperts,
                consultationPatient,
                consultStatus: CONSULT_STATUS.PENDING_REVIEW,
                invitedOrg: consultationExperts[0]?.hospitalName,
                invitedOrgCode: consultationExperts[0]?.orgCode,
                pk: consultPk.value,
                remoteApplyPk: formData.productionFk,
            })
        }
    })
}

function uploadFileResponseFilter(fileList: UploadUserFile[]) {
    if (!fileList || fileList.length === 0) return undefined

    const response = fileList[0].response as any

    return response?.data?.data
}

async function sendGetConsultationPk() {
    const { data } = await getConsultationPk()

    consultPk.value = data
    router.replace(`?consultPk=${data}`)
}

async function sendGetProductionList() {
    const { data } = await getProductionList({
        limit: 100,
        page: 1,
    })

    productionList.value = data
}

async function sendJudgeExpertTime(params: any) {
  const { data } = await judgeExpertTime(params)

  if (data.data.consultationTime) {
    ElMessage({
      message: `会诊冲突, 专家：${data.data.timeConflict}`,
      type: 'warning',
      duration: 6000,
    })
  } else if (data.data.expertScheduling) {
    ElMessage.warning({
      message: `日程冲突，专家：${data.data.schedulingConflict}`,
      type: 'warning',
      duration: 6000,
    })
  }
}

async function sendInitiateConsultation(params: any) {
    await initiateConsultation(params)

    sendUpdateStatus({
        auditStatus: CONSULT_STATUS.PENDING_CONSULT,
        originaStatus: CONSULT_STATUS.NOT_SUBMITTED,
        consultPk: consultPk.value,
        isReject: true,
    })
}

async function sendUpdateStatus(params: any) {
    await updateStatus(params)

    router.go(-1)
}
</script>

<style lang="scss" scoped>
:deep(.el-date-editor.el-input) {
    width: 100%;
}

.schedule-day {
    @apply inline-block ml-2 px-2 py-1 text-xs rounded max-w-20 bg-sky-50
        text-sky-700 border border-sky-200 font-medium;
}

.admission-type-box:deep(.options) {
    @apply mr-8px;
}

.selected-expert-scrollbar {
    @apply flex-1;
}

.submit-box {
    @apply flex justify-end pb-20px;
}

.agreement-box {
    @apply flex items-center mr-24px;
}
</style>
