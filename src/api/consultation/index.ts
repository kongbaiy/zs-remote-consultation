import { api } from '@packages/utils'

export const getInvitationConsultationList = (params: any) => api.post('/r2/service/consultation/pageListInvite', params)
export const getInvitedConsultationList = (params: any) => api.post('/r2/service/consultation/pageListInvited', params)
export const getRecordList = (params: any) => api.post('/r2/service/consultation/records', params)
export const getProductionList = (params: any) => api.post('/r2/service/productionUser/pageList', params)
export const getConsultationInfo = (pk: string) => api.get(`/r2/service/consultation/getConsultationInfo?pk=${pk}`)
export const saveConsultationOpinion = (params: any) => api.post('/r2/service/consultationExpert/saveExpertOpinion', params)
export const saveMaterial = (params: any) => api.post(`/r2/service/consultationMaterial/saveMaterial`, params)
export const getMaterials = (params: any) => api.get(`/r2/service/consultationMaterial/getMaterials?pk=${params.pk}&fileSource=${params.fileSource}`)
export const deleteMaterials = (pk: string) => api.get(`/r2/service/consultationMaterial/delMaterials?pk=${pk}`)
export const getConsultationPk = () => api.get('/r2/service/consultation/getConsultationPk')
export const getHospitals = (orgCode: string) => api.get(`/organization/organ/1.0/cooperationAgreements/selectCooperationOrgInfo?orgCode=${orgCode}`)
export const getCareer = () => api.get(`/system/manage/1.0/sysBaseCaree/selectTreeCareer`)
export const getExpertUsers = (params: any) => api.post(`/r2/service/consultationExpert/getExpertUsers`, params)
export const createMeetRoom = (params: any) => api.post(`/k2/invitation/1.0/authRecord/createOrJoinWebrtcRoom`, params)
export const judgeExpertTime = (params: any) => api.post(`/r2/service/expertScheduling/judgeExpertTimes`, params)
export const initiateConsultation = (params: any) => api.post(`/r2/service/consultation/initiateConsultation`, params)
export const updateStatus = (params: any) => api.post(`/r2/service/consultation/updateStatus`, params)

export function uploadFile(params: { file: File }) {
    const formData = new FormData()

    formData.append('file', params.file)
    return api.post(`/r2/service/consultationMaterial/uploadFile`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
}
