<template>
    <module title="会诊进度">
        <el-steps :active="process.length" process-status="success">
            <el-step
                v-for="(item, index) in process"
                :key="index"
                :title="item.title"
                :icon="item.status === 'finish' ? SuccessFilled : ''"
            >
                <template #description>
                    <div v-if="item.description" class="step-description">
                        {{ item.description }}&nbsp;&nbsp;&nbsp;&nbsp;{{ item.date }}
                    </div>
                </template>
            </el-step>
        </el-steps>
    </module>

    <module title="进度进度">
        <el-table border :data="detailInfo.consultationAudits" row-key="pk" class="w-full">
            <el-table-column prop="date" type="index" label="序号" width="80" />
            <el-table-column prop="auditOrg" label="审核机构" />
            <el-table-column prop="address" label="审核状态">
                <template #default="{ row }">
                    {{ consultStatus[row.auditStatus - 1]?.text }}
                </template>
            </el-table-column>
            <el-table-column prop="auditor" label="审核人" />
            <el-table-column prop="auditTime" label="审核时间" />
            <el-table-column prop="address" label="驳回说明" />
        </el-table>
    </module>

    <module title="申请信息">
        <el-space spacer="|" class="space" fill :fill-ratio="0">
            <div class="space-item">
                <p class="space-type">
                    会诊类型
                </p>
                <p class="space-text">
                    {{ detailInfo.consultTypeLabel || '--' }}
                </p>
            </div>

            <div class="space-item">
                <p class="space-type">
                    会诊方式
                </p>
                <p class="space-text">
                    {{ consultMethod[detailInfo.consultMethod] || '--' }}
                </p>
            </div>

            <div class="space-item">
                <p class="space-type">
                    会诊录制
                </p>
                <p class="space-text">
                    {{ recordType[detailInfo.needRecord] || '--' }}
                </p>
            </div>

            <div class="space-item">
                <p class="space-type">
                    会诊时间
                </p>
                <p class="space-text">
                    {{ detailInfo.consultStartTime || '--' }}
                </p>
            </div>

            <div class="space-item">
                <p class="space-type">
                    是否允许调整会诊时间
                </p>
                <p class="space-text">
                    {{ adjustConsulTimeMap[detailInfo.adjustableFlag] || '--' }}
                </p>
            </div>
        </el-space>

        <div class="label-value">
            <p class="label">
                会诊说明
            </p>
            <p class="label">
                {{ detailInfo.consultDesc || '--' }}
            </p>
        </div>

        <div class="label-value">
            <p class="label">
                会诊专家
            </p>
            <p class="value">
                <expert-tag
                    v-for="item in detailInfo.consultationExperts"
                    :key="item.pk"
                    :name="item.expertName"
                    :avatar="`${user.domainName}/${item.expertAvatar}`"
                    :dept-name="item.expertDept"
                    :hospital-name="item.expertOrgName"
                    class="mt-4px mr-24px"
                />
            </p>
        </div>

        <!-- <div class="label-value flex">
            <p class="label">
                接受非点名专家：
            </p>
            <p class="value">
                否
            </p>
        </div> -->

        <el-divider />

        <el-table border :data="[detailInfo.consultationPatient]" class="w-full">
            <el-table-column prop="patientName" label="患者姓名" />
            <el-table-column prop="gender" label="性别">
                <template #default="{ row }">
                    {{ genderMap[row?.gender] }}
                </template>
            </el-table-column>
            <el-table-column prop="birthDate" label="出生日期" />
            <el-table-column prop="medicalRecordNo" label="病历号" />
            <el-table-column prop="admissionType" label="类型">
                <template #default="{ row }">
                    {{ hospitalizedType[row?.admissionType] }}
                </template>
            </el-table-column>
            <el-table-column prop="mobile" label="手机号" />
            <el-table-column prop="idCardNo" label="身份证号" />
            <el-table-column prop="contactAddress" label="家庭住址" width="300" />
        </el-table>

        <div class="label-value flex">
            <p class="label">
                接受非点名专家：
            </p>
            <el-link type="primary" @click="visibleTabInfo = true">
                查看
            </el-link>
        </div>

        <el-divider />

        <el-space spacer="|" class="space" fill :fill-ratio="0">
            <div class="space-item">
                <p class="space-type">
                    发起人
                </p>
                <p class="space-text">
                    会诊类型
                </p>
            </div>
        </el-space>
    </module>

    <div class="buttons">
        <el-button v-if="!hasBetweenTime([detailInfo.consultStartTime, detailInfo.opinionEndTime])" type="primary">
            等待开始
        </el-button>

        <el-button v-else-if="hasBetweenTime([detailInfo.consultStartTime, detailInfo.opinionEndTime])" type="primary" @click="handleWriteReport">
            去写报告
        </el-button>

        <div v-if="hasBetweenTime([detailInfo.consultStartTime, detailInfo.opinionEndTime]) && detailInfo.consultMethod !== 1" class="ml-12px">
            <el-button type="primary">
                进入远控
            </el-button>
            <el-button type="primary" @click="handleConsult">
                进入会诊
            </el-button>
        </div>
    </div>

    <el-dialog v-model="visibleTabInfo">
        <tab-info :data="detailInfo" :pk="route.query.pk" @delete-success="sendGetConsultationInfo" />
    </el-dialog>
</template>

<script lang="ts" setup>
import { createMeetRoom, getConsultationInfo } from '@/api'
import { adjustConsulTimeMap, consultMethod, consultStatus, genderMap, hospitalizedType, recordType } from '@/maps'
import { SuccessFilled } from '@element-plus/icons-vue'

import { useUserStore } from '@packages/stores'
import { useRoute } from 'vue-router'

import TabInfo from '../../report/component/tab-info.vue'
import ExpertTag from '../add/component/expert-tag.vue'
import Module from '../component/module.vue'

const route: any = useRoute()
const user = useUserStore()

const detailInfo = ref<any>({})
const visibleTabInfo = ref<boolean>(false)
const process = reactive<any[]>([
    { title: '提交申请', description: '自动通过' },
    { title: '审核', description: '自动通过' },
    { title: '受理', description: '自动通过' },
    { title: '会诊', description: '自动通过' },
    { title: '结束', description: '自动通过' },
])

sendGetConsultationInfo()

function handleConsult() {
    sendCreateMeetRoom(detailInfo.value)
}

function handleWriteReport() {
    window.open(`write-report?pk=${detailInfo.value.pk}`, '_blank')
}

function hasBetweenTime(timeQuantum: string[], currentDate?: string) {
  let isBetween = true
  const currentTime = currentDate ? new Date(currentDate) : new Date()
  const startTime = new Date(timeQuantum[0])
  const endTime = new Date(timeQuantum[1])
  const t1 = currentTime.getTime() - startTime.getTime()
  const t2 = currentTime.getTime() - endTime.getTime()
  if (t1 < 0 || t2 > 0) isBetween = false

  return isBetween
}

async function sendGetConsultationInfo() {
    const { data } = await getConsultationInfo(route.query.pk as string)

    data.consultationAudits?.forEach((item: any, index: number) => {
        if (item.auditor) {
            process[index].description = consultStatus[item.auditStatus]?.text
            process[index].date = item.auditTime
            process[index].status = 'finish'
        }
    })
    detailInfo.value = data
}

async function sendCreateMeetRoom(params: any) {
  const { userCode, name } = user.userInfo
  const endTime = new Date(params.consultEndTime).getTime()

  await createMeetRoom({
    assistAppFk: params.remoteApplyPk,
    type: 1,
    joinType: 1,
    userCode,
  })

  window.open(
    `https://www.lightsoft.life:21100/rooms/${params.remoteApplyPk}-room?${params.remoteApplyPk}&${userCode}&${endTime}&${name}&1&${params.patientId}`,
    '__blank',
  )
}
</script>

<style lang="scss" scoped>
:deep(.el-table__header th) {
    @apply bg-#f7f7f7;
}

.space {
    @apply w-full;
}

:deep(.el-space span) {
    @apply text-transparent fw-400 lh-40px b-l-1px b-l-solid b-#E8E8E8;
}

.space-type {
    @apply mb-4px text-14px text-#868b94;
}

.space-text {
    @apply text-14px text-#001832;
}

.label-value {
    @apply mt-24px;
}

.label {
    @apply text-14px text-#868b94;
}

.value {
    @apply text-14px text-#001832;
}

.buttons {
    @apply flex justify-end pb-24px;
}

.step-description {
    @apply inline-flex p-8px text-14px text-#868b94 bg-#f7f7f7 rd-4px;
}
</style>
