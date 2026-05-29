<template>
    <div class="module-container">
        <div class="module-header">
            <p v-if="type === 'default'" class="module-title">
                <img src="@/assets/images/icon/controlled_icon.png" alt="" class="module-title-icon">{{ title }}
            </p>

            <div v-else-if="type === 'tabs'" class="tabs">
                <p
                    v-for="(item, index) in tabs"
                    :key="index"
                    class="tabs-item"
                    :class="{ 'tabs-item__active': activeTabsIndex === index }"
                    @click="handleTabs(index)"
                >
                    {{ item.label }}
                </p>
            </div>
        </div>
        <div class="module-main">
            <slot />
        </div>
    </div>
</template>

<script lang="ts" setup>
type Type = 'default' | 'tabs'

interface Props {
    type?: Type
    tabs?: { label: string, value: any }[]
    title?: string
    moduleValue?: any
}

const props = withDefaults(defineProps<Props>(), {
    type: 'default',
})
const emits = defineEmits(['update:modelValue', 'tabsChange'])

const activeTabsIndex = ref<number>(0)

function handleTabs(index: number) {
    const { tabs = [] } = props

    activeTabsIndex.value = index

    emits('tabsChange', index)
    emits('update:modelValue', tabs[index]?.value)
}
</script>

<style lang="scss" scoped>
.module-container {
    @apply of-hidden mb-24px b-1 b-solid b-#E8E8E8 rd-6px;
}

.module-header {
    @apply p-y-8px p-x-24px bg-#e6f2ff;
}

.module-title {
    @apply flex items-center text-15px text-#294e77 fw-500;
}

.module-title-icon {
    @apply mr-6px w-16px h-16px;
}

.module-main {
    @apply p-24px;
}

.tabs {
    @apply flex items-center;
}

.tabs-item {
    @apply mr-30px h-full text-15px text-#294e77 cursor-pointer;
}

.tabs-item__active {
    @apply text-#0d82ff fw-bold;
}
</style>1
