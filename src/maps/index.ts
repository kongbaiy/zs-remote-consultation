import type { EpPropMergeType } from 'element-plus/es/utils/index.mjs'

export const genderMap: Record<number, string> = {
    1: '男',
    0: '女',
}

export const consultType: Record<number, string> = {
    0: '普通会诊',
    1: '急诊会诊',
}

export const consultMethod: Record<number, string> = {
    0: '视频会诊',
    1: '非视频会诊',
}

export const consultStatus: Record<number, { text: string, type: EpPropMergeType<StringConstructor, 'info' | 'warning' | 'danger' | 'success' | 'primary', unknown> | undefined }> = {
    0: { text: '待提交', type: 'info' },
    1: { text: '待审核', type: 'warning' },
    2: { text: '已驳回', type: 'danger' },
    3: { text: '待受理', type: 'warning' },
    4: { text: '未通过', type: 'danger' },
    5: { text: '待会诊', type: 'warning' },
    6: { text: '待完善', type: 'warning' },
    7: { text: '进行中', type: 'success' },
    8: { text: '待总结', type: 'warning' },
    9: { text: '已取消', type: 'info' },
    10: { text: '系统通过', type: 'success' },
}

export const fileType: Record<number, string> = {
    0: 'unknown',
    1: 'image',
    2: 'pdf',
    3: 'doc',
    4: 'xls',
    5: 'ppt',
    6: 'txt',
    7: 'zip',
    8: 'dicom',
}

export const recordType: Record<number, string> = {
    0: '否',
    1: '是',
}

export const adjustConsulTimeMap: Record<number, string> = {
    0: '否',
    1: '是',
}

export const hospitalizedType: Record<number, string> = {
    0: '住院',
    1: '门诊',
    2: '急诊',
    3: '其他',
}
