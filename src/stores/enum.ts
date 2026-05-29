import { getConfig } from '@/api'
import { defineStore } from 'pinia'

interface Enum {
    [key: string]: Array<{ label: string, value: string | number }>
}

export const useEnumStore = defineStore('service', () => {
    const data = ref<Enum>()

    getConfig().then((res: { data: Enum }) => {
        data.value = res.data
    })

    return {
        data,
    }
})
