import { api } from '@packages/utils'

import type { HoldingTime } from './index.interface'

export interface IHoldingTime {
  pk: string | number
  time: string
}

export const getAuthHoldingTime = (params: HoldingTime) => api.get(`/k2/invitation/1.0/device/holdingTime?pk=${params.pk}&time=${params.time}`)

export const getHoldingTime = (params: HoldingTime) => api.get(`/k2/invitation/1.0/applyRemote/holdingTime?pk=${params.pk}&time=${params.time}`)
