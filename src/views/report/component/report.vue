<template>
    <div class="report-container">
        <img v-if="type === 'view'" src="@/assets/images/icon/download_icon.png" alt="" class="download-icon" @click="handleDownload">
        <img v-if="type === 'view'" src="@/assets/images/icon/print_icon.png" alt="" class="print-icon" @click="handlePrint">

        <div class="report-content">
            <p class="report-time">
                会诊时间：{{ content(data.consultStartTime) }}
            </p>
            <p class="report-hospital">
                <img src="" alt="" class="report-logo">{{ content(data.inviteOrg) }}
            </p>
            <p class="report-title">
                远程会诊报告单
            </p>
            <div class="report-info">
                <div class="report-row mt-0!">
                    <p class="report-cell">
                        <span class="report-label">姓名：</span>
                        <span class="report-value">{{ content(data.consultationPatient?.patientName) }}</span>
                    </p>

                    <p class="report-cell">
                        <span class="report-label">性别：</span>
                        <span class="report-value">{{ content(data?.genderLabel) }}</span>
                    </p>

                    <p class="report-cell">
                        <span class="report-label">年龄：</span>
                        <span class="report-value">{{ content(data?.age) }}</span>
                    </p>

                    <p class="report-cell">
                        <span class="report-label">会诊号：</span>
                        <span class="report-value">{{ content(pk) }}</span>
                    </p>
                </div>
                <div class="report-row">
                    <div class="report-cell w-56%">
                        <span class="report-label">申请医院/科室：</span>
                        <span class="report-value">{{ content(data.inviteOrg) }} / {{
                            content(data.inviteDept) }}</span>
                    </div>
                    <div class="report-cell w-44%">
                        <span class="report-label">申请医生：</span>
                        <span class="report-value">{{ content(data.inviterName) }}</span>
                    </div>
                </div>
                <div class="report-row">
                    <div class="report-cell">
                        <p class="report-label">
                            患者病情及会诊目的:
                        </p>
                        <p class="report-value">
                            {{ content(data.consultDesc) }}
                        </p>
                    </div>
                </div>
            </div>

            <div class="report-info">
                <p class="report-label">
                    会诊意见
                </p>

                <div v-for="(item, index) in data.consultationExperts" :key="index" class="report-row">
                    <div class="report-cell">
                        <p class="report-label">
                            <span class="mr-24px">{{ item.expertName }}</span><span
                                class="mr-24px"
                            >{{ item.careerName }}</span><span class="mr-24px">{{ item.expertOrgName }}<span
                                v-if="item.expertDept"
                            >·{{ item.expertDept }}</span></span>
                        </p>
                        <div class="report-value" v-html="item.expertOpinion" />
                    </div>
                </div>
            </div>

            <div v-if="type === 'edit'" class="write-report">
                <toolbar
                    style="border-bottom: 1px solid #868b94;" :editor="editorRef" mode="default"
                    :default-config="toolbarConfig"
                />
                <editor
                    v-model="valueHtml" style="height: 500px; overflow-y: hidden;" mode="default"
                    :default-config="editorConfig" @on-created="handleCreated"
                />
            </div>

            <div v-if="type === 'edit'" class="report-btns">
                <el-button type="primary" :loading="loading" @click="handleSubmit">
                    提交意见
                </el-button>
            </div>

            <div class="report-footer">
                <p class="consultation-member-title">
                    会诊成员：
                </p>

                <div class="consultation-member-box">
                    <div v-for="(item, index) in data.consultationExperts" :key="index" class="consultation-member">
                        <span class="consultation-member-text">{{ item.expertName }}</span>
                        <img :src="`${accessToken.domainName}/${item.signPicture}`" alt="" class="consultation-member-img">
                    </div>

                    <div class="consultation-member flex">
                        <span class="consultation-member-text">{{ data.consultationExperts?.[0]?.opinionTime }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { getAccessToken } from '@packages/utils'
// eslint-disable-next-line ts/ban-ts-comment
// @ts-ignore
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import { ElLoading } from 'element-plus'
import html2Canvas from 'html2canvas'

import { jsPDF } from 'jspdf'
import '@wangeditor/editor/dist/css/style.css'

interface Props {
    data: any
    pk: string
    type: 'edit' | 'view'
}

const props = withDefaults(defineProps<Props>(), {
    type: 'view',
})
const emits = defineEmits(['submit'])
const loading = defineModel<boolean>('loading')

const toolbarConfig = {
    excludeKeys: [
       'group-image',
       'group-video',
    ],
}
const editorConfig = {
    placeholder: '请输入内容...',
}
const accessToken = getAccessToken()
const editorRef = shallowRef()
const valueHtml = ref<string>()

function handleCreated(editor: any) {
    editorRef.value = editor
}

function handleSubmit() {
    emits('submit', {
        html: valueHtml.value,
        text: editorRef.value.getText(),
    })
}

function handleDownload() {
    const reportContent = document.querySelector('.report-content')
    const loadingInstance = ElLoading.service()

    html2Canvas(reportContent as HTMLElement, {
        scale: 2,
    }).then((canvas) => {
        // eslint-disable-next-line new-cap
        const pdf = new jsPDF('p', 'mm', 'a4') // A4纸，纵向
        const ctx = canvas.getContext('2d') as CanvasRenderingContext2D
        const a4w = 190
        const a4h = 272 // A4大小，210mm x 297mm，四边各保留10mm的边距，显示区域190x277
        const imgHeight = Math.floor((a4h * canvas.width) / a4w) // 按A4显示比例换算一页图像的像素高度
        let renderedHeight = 0

      while (renderedHeight < canvas.height) {
        const page = document.createElement('canvas')
        page.width = canvas.width
        page.height = Math.min(imgHeight, canvas.height - renderedHeight) // 可能内容不足一页

        // 用getImageData剪裁指定区域，并画到前面创建的canvas对象中
        const pageContext = page.getContext('2d')
        if (!pageContext) {
            throw new Error('Failed to get canvas context')
        }
        pageContext.putImageData(
            ctx.getImageData(
              0,
              renderedHeight,
              canvas.width,
              Math.min(imgHeight, canvas.height - renderedHeight),
            ),
            0,
            0,
          )
        pdf.addImage(
          page.toDataURL('image/jpeg', 1.0),
          'JPEG',
          10,
          10,
          a4w,
          Math.min(a4h, (a4w * page.height) / page.width),
        ) // 添加图像到页面，保留10mm边距

        renderedHeight += imgHeight
        if (renderedHeight < canvas.height) {
          pdf.addPage() // 如果后面还有内容，添加一个空页
        }
        // delete page;
      }

      pdf.save(`会诊报告单-${props.pk}.pdf`)
      loadingInstance.close()
    })
}

function handlePrint() {
    const reportContent = document.querySelector('.report-content')
    const loadingInstance = ElLoading.service()

    html2Canvas(reportContent as HTMLElement, {
        scale: 2,
    }).then((canvas) => {
        // const imgData = canvas.toDataURL('image/png');
        // const imgWidth = 210; // A4纸张宽度，单位mm
        // const pageHeight = 295; // A4纸张高度，单位mm
        // const imgHeight = (canvas.height * imgWidth) / canvas.width; // 按比例计算图片高度，单位mm
        // let heightLeft = imgHeight;
        // let position = 0;

        // const pdf = new jsPDF('p', 'mm', 'a4');
        // pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        // heightLeft -= pageHeight;
        //     console.log('heightLeft: ', heightLeft);

        // while (heightLeft > 0) {
        //     position = heightLeft - imgHeight;
        //     pdf.addPage();
        //     pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        //     heightLeft -= pageHeight;
        // }

        // pdf.autoPrint();
        // window.open(pdf.output('bloburl'), '_blank');

        const imgData = canvas.toDataURL('image/png')
        const imgWidth = 190 // A4纸张宽度，单位mm
        const pageHeight = 277 // A4纸张高度，单位mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width // 按比例计算图片高度，单位mm
        let heightLeft = imgHeight
        let position = 0
        // eslint-disable-next-line new-cap
        const pdf = new jsPDF('p', 'mm', 'a4')
        pdf.addImage(imgData, 'PNG', 10, position + 10, imgWidth, imgHeight)
        heightLeft -= pageHeight
        console.log('heightLeft: ', heightLeft)
        while (heightLeft > 0) {
            position = heightLeft - imgHeight
            pdf.addPage()
            pdf.addImage(imgData, 'PNG', 10, position + 10, imgWidth, imgHeight)
            heightLeft -= pageHeight
        }
        pdf.autoPrint()
        window.open(pdf.output('bloburl'), '_blank')
        loadingInstance.close()
    })
}

function content(data: any) {
    return data || '--'
}
</script>

<style lang="scss" scoped>
.report-container {
    @apply relative;
}

.report-time {
    @apply text-18px text-#001832;
}

.report-hospital {
    @apply mt-38px text-38px text-#001832 text-center;
}

.report-title {
    @apply mt-43px mb-8px text-20px text-#001832 text-center;
}

.report-info {
    @apply p-24px b-t-2 b-t-solid b-#7F8B98;
}

.report-row {
    @apply flex justify-between mt-26px;
}

.report-label,
.report-value {
    @apply text-16px;
}

.report-label {
    @apply text-#001832;
}

.report-value {
    @apply text-#A4ACB5 lh-26px;
}

.write-report {
    @apply b-1 b-solid b-#868B94;
}

.report-btns {
    @apply mt-16px text-right;
}

.report-footer {
    @apply flex mt-32px p-y-24px p-x-24px b-t-2 b-t-solid b-#7F8B98;
}

.consultation-member-box {
    @apply flex-1 flex justify-between;
}

.consultation-member {
    @apply flex;
}

.consultation-member-title {
    @apply text-16px text-#001832;
}

.consultation-member-text {
    @apply text-#6E7B8A;
}

.consultation-member-img {
    @apply ml-10px max-h-56px;
}

.download-icon {
    @apply absolute top-12px right-66px w-24px h-24px cursor-pointer;
}

.print-icon {
    @apply absolute top-12px right-10px w-24px h-24px cursor-pointer;
}
</style>
