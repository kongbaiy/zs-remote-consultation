<template>
    <div
        v-for="(item, index) in data"
        :key="item.value"
        class="options"
        :class="{ options__active: item.active }"
        @click="handleSelect(index)"
    >
        {{ item.label }}
        <el-icon v-if="item.active" :size="10" class="selected-icon">
            <ep-select />
        </el-icon>
    </div>
</template>

<script lang="ts" setup>
interface Options {
    label: string
    value: string | number
}

interface Props {
    data: (Options & Partial<{ active: boolean }>)[]
    modelValue: any | any[]
    multiple?: boolean
}

const props = defineProps<Props>()
const emits = defineEmits(['update:modelValue'])

watch(() => props.modelValue, (newValue: any) => {
    const { data } = props

    data.forEach((item: any) => {
        if (item.value === newValue) item.active = true
    })
}, {
    deep: true,
    immediate: true,

})

function handleSelect(index: number) {
    const { data, multiple } = props

    if (multiple) {
        const values = []

        data[index].active = !data[index].active

        for (let i = 0; i < data.length; i++) {
            if (data[i].active) values.push(data[i].value)
        }

        emits('update:modelValue', values)
    } else {
        const { value } = data[index]

        data.forEach((fItem, fIndex) => {
            fItem.active = fIndex === index
        })
        emits('update:modelValue', value)
    }
}
</script>

<style lang="scss" scoped>
.options {
    @apply relative box-border flex items-center mr-16px p-x-12px h-32px
        b-1 b-solid b-#e8e8e8 bg-#f7f7f7 rd-4px cursor-pointer;

    &:last-child {
        @apply mr-0;
    }
}

.options__active {
    @apply b-#0b82ff;
}

.selected-icon {
    @apply absolute bottom-0 right-0 flex items-center justify-end w-12px h-12px text-white bg-#0d82ff lh-1 rd-lt-12px;
}
</style>
