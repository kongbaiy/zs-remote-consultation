import { api } from '@packages/utils'

export const getConfig = () => api.get('/r2/service/consultation/config')
