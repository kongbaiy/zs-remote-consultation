<template>
    <div v-if="datePickerShow" class="calendar-box">
        <el-calendar ref="calendar" v-model="calendarDate">
            <template #header="{ date }">
                <div class="calendar-head-show">
                    <arrow-left-bold class="calendar-head-icon" @click="changeDate('prev-month')" />
                    <span class="calendar-head-text">{{ date }}</span>
                    <arrow-right-bold class="calendar-head-icon" @click="changeDate('next-month')" />
                </div>
            </template>
            <template #date-cell="{ data }">
                <p
                    class="calendar-day-show" :class="[
                        data.isSelected && !isDateDisabled(data) ? 'calendar-day-ok' : '',
                        todayTimeHight === data.day ? 'today-time-hight' : '',
                        isDateDisabled(data) ? 'date-disabled' : '',
                    ]"
                >
                    {{ data.day.split('-').slice(2).join('-') }}
                </p>
            </template>
        </el-calendar>
        <div class="calendar-operate-box">
            <el-button @click.stop="datePickerShow = !datePickerShow">
                {{ $t('back') }}
            </el-button>
            <el-button color="#0D82FF" @click.stop="selectCalendarDate">
                {{ $t('confirm') }}
            </el-button>
        </div>
    </div>
    <div v-else class="control-time-main">
        <div class="week-box">
            <div
                v-for="(item, index) in weeks" :key="index" class="week" :class="{
                    week__active: holdingTimeQuery.time === item.date,
                }" @click="handleWeek(item)"
            >
                <div class="week-text" :style="{ color: item.date === todayTime ? '#3782E7' : '' }">
                    {{ item.week }}
                </div>
                <div class="week-date">
                    {{ item.m }}-{{ item.d }}
                </div>
            </div>
            <div class="calendar-show">
                <img src="@/assets/images/icon/calendar_icon.png" alt="" class="calendar-icon" @click="handleOpenCalendar">
            </div>
        </div>

        <div class="main">
            <div class="time-box">
                <div class="time">
                    <div class="time-title">
                        <img src="@/assets/images/icon/time_night_icon.png" alt="" class="time-icon">
                        凌晨
                    </div>
                    <div class="time-list">
                        <!-- <div
              v-for="item in holdingTime?.night"
              :key="item"
              :class="{
                            'time-item': true,
                            'time-item__error': item.status === ETimeStatus.USED,
                            'time-item__disabled': item.status === ETimeStatus.EXPIRED,
                            'time-item__success': (times && times[0]?.timeStr === item.timeStr && todayWeek === '今天') || (times && times[1]?.timeStr === item.timeStr),
                        }"
              @click="handleTime(item)"
            >
              {{ item.timeStr }}
            </div> -->
                        <div
                            v-for="item in holdingTime?.night" :key="item.timeStr" class="time-item" :class="{
                                'time-item__error': item.status === ETimeStatus.USED,
                                'time-item__disabled': item.status === ETimeStatus.EXPIRED,
                                'time-item__success': isActiveTime(item),
                            // 'time-item__success': (times.get('start')?.timeStr === item.timeStr && todayWeek === '今天') || (times.get('end')?.timeStr === item.timeStr),
                            }" @click="handleTime(item)"
                        >
                            {{ item.timeStr }}
                        </div>
                    </div>
                </div>

                <div class="time">
                    <div class="time-title">
                        <img src="@/assets/images/icon/time_an_icon.png" alt="" class="time-icon-special">
                        上午
                    </div>
                    <div class="time-list">
                        <div
                            v-for="item in holdingTime?.am" :key="item.timeStr" class="time-item" :class="{
                                'time-item__error': item.status === ETimeStatus.USED,
                                'time-item__disabled': item.status === ETimeStatus.EXPIRED,
                                'time-item__success': isActiveTime(item),
                            // 'time-item__success': (times.get('start')?.timeStr === item.timeStr && todayWeek === '今天') || (times.get('end')?.timeStr === item.timeStr),
                            }" @click="handleTime(item)"
                        >
                            {{ item.timeStr }}
                        </div>
                    </div>
                </div>

                <div class="time">
                    <div class="time-title">
                        <img src="@/assets/images/icon/time_pm_icon.png" alt="" class="time-icon-special">
                        下午
                    </div>
                    <div class="time-list">
                        <div
                            v-for="item in holdingTime?.noon" :key="item.timeStr" class="time-item" :class="{
                                'time-item__error': item.status === ETimeStatus.USED,
                                'time-item__disabled': item.status === ETimeStatus.EXPIRED,
                                'time-item__success': isActiveTime(item),
                            // 'time-item__success': (times.get('start')?.timeStr === item.timeStr && todayWeek === '今天') || (times.get('end')?.timeStr === item.timeStr),
                            }" @click="handleTime(item)"
                        >
                            {{ item.timeStr }}
                        </div>
                    </div>
                </div>

                <div class="time">
                    <div class="time-title">
                        <img src="@/assets/images/icon/time_ev_icon.png" alt="" class="time-icon">
                        晚上
                    </div>
                    <div class="time-list">
                        <div
                            v-for="item in holdingTime?.eve" :key="item.timeStr" class="time-item" :class="{
                                'time-item__error': item.status === ETimeStatus.USED,
                                // 'time-item__disabled': item.status === ETimeStatus.EXPIRED,
                                'time-item__disabled': item.status === ETimeStatus.EXPIRED,
                                'time-item__success': isActiveTime(item),
                            // 'time-item__success': (times.get('start')?.timeStr === item.timeStr && todayWeek === '今天') || (times.get('end')?.timeStr === item.timeStr),
                            }" @click="handleTime(item)"
                        >
                            {{ item.timeStr }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-operate-box">
            <el-button @click.stop="handleCancel">
                {{ $t('cancel') }}
            </el-button>
            <el-button color="#0D82FF" @click.stop="handleConfirmTime">
                {{ $t('confirm') }}
            </el-button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { getAuthHoldingTime, getHoldingTime } from '@/api'
import { ArrowLeftBold, ArrowRightBold } from '@element-plus/icons-vue'
import moment from 'moment'
import { onMounted } from 'vue'
import type { CalendarDateType, CalendarInstance } from 'element-plus'
import { getDatesOfNextWeek } from './utils/time'

export interface IHoldingTime {
    pk: string | number
    time: string
}

const props = defineProps({
    pk: {
        type: String,
        default: null,
    },
    serviceType: {
        type: String,
        default: 'getAuthHoldingTime',
    },
    feedbackTime: {
        type: Array,
        default: () => [],
    },
    selectedFirst: {
        type: Boolean,
        default: false,
    },
    autoSelectFirst: {
        type: Boolean,
        default: true,
    },
})
const emitPicker = defineEmits(['confirm', 'cancel'])
const { t } = useI18n()
enum ETimeStatus {
    USED = 1,
    EXPIRED,
}

const todayTime = moment().format('YYYY-M-D')
const weeks: any = ref<any[]>(getDatesOfNextWeek(7))
const holdingTimeQuery = reactive<IHoldingTime >({
    pk: '',
    time: weeks.value[0].date,
})
const holdingTime: any = ref({})
// const times: any = ref<string[]>([])
const times = reactive(new Map<'start' | 'end', any>())
const serviceType = ref<string>('')
const initialLoading = ref<boolean>(true)
const todayTimes = ref({})
const todayWeek = ref('今天')
// const emit = defineEmits(['currTimeData']);
// const selectedStart = ref<string | null>(null)
const todayDate = moment().format('YYYY-M-D')
const datePickerRef = ref<{ focus: () => void } | null>(null) // 日期组件实例
// 点击打开日期选择控件
const datePickerShow = ref(false)
const calendarDate = ref() // 选中的时间
const todayTimeHight = ref(moment(calendarDate.value).format('YYYY-MM-DD'))

onMounted(() => {
    holdingTimeQuery.pk = props.pk
    serviceType.value = props.serviceType
})

watch(
    () => props.pk,
    (newVal) => {
        if (newVal) {
            holdingTimeQuery.pk = props.pk
            serviceType.value = props.serviceType

            // 清空原来的 times
            times.clear()
            if (props.feedbackTime && props.feedbackTime.length) {
                if (props.feedbackTime[0]) times.set('start', props.feedbackTime[0])
                if (props.feedbackTime[1]) times.set('end', props.feedbackTime[1])
            }

            sendServer()
        }
    },
    { immediate: true },
)

function isActiveTime(item: any) {
    const curDate = holdingTimeQuery.time

    // 今天且已过期，不高亮
    if (item.status === ETimeStatus.EXPIRED) return false

    const start = times.get('start')
    const end = times.get('end')

    const matchStart = !!start && start.date === curDate && start.timeStr === item.timeStr
    const matchEnd = !!end && end.date === curDate && end.timeStr === item.timeStr

    return matchStart || matchEnd
}

// function handleWeek(currentItem: any) {
//   todayWeek.value = currentItem.week
//   times.value = []
//   holdingTimeQuery.time = currentItem.date
//   sendServer()
// }
// 判断“在指定日期下，这个 slot 是否已过期”
// function isPastOn(dateStr: string, item: any) {
//     if (dateStr !== todayDate) return false
//     const now = moment()
//     const slot = moment(item.timeStr, 'HH:mm')
//     return slot.isBefore(now, 'minute')
// }
// function isPastTodayTime(item: any) {
//   if (todayWeek.value !== '今天') return false
//   // 使用 moment 对 HH:mm 做时间比较（避免字符串比较的边界问题）
//   const now = moment()
//   const slot = moment(item.timeStr, 'HH:mm')
//   return slot.isBefore(now, 'minute')
// }

function resetToToday() {
    // 重置 todayWeek 和 holdingTimeQuery.time
    todayWeek.value = '今天'
    holdingTimeQuery.time = weeks.value[0].date
    todayTimeHight.value = todayDate

    // 清空选中的 times
    times.clear()
    todayTimes.value = {}

    // 可选：如果有初始授权时间，需要重新拉取
    sendServer()
}

// function handleWeek(currentItem: any) {
//   todayWeek.value = currentItem.week
//   holdingTimeQuery.time = currentItem.date

//   // 判断 start 是否已经存在，如果存在 → 保留 start，不清空 end
//   if (!times.has('start')) {
//     times.clear()
//   } else {
//     times.delete('end') // 切换日期只清空 end
//   }

//   sendServer()
// }

function handleWeek(currentItem: any) {
    todayWeek.value = currentItem.week
    holdingTimeQuery.time = currentItem.date
    sendServer()
}

function handleTime(item: any) {
    if (item.status === ETimeStatus.USED || item.status === ETimeStatus.EXPIRED) return

    const slot = { ...item, date: holdingTimeQuery.time }
    const start = times.get('start')
    const end = times.get('end')
    const isToday = holdingTimeQuery.time === todayDate

    // 点击 start（已选中）
    if (start && start.date === slot.date && start.timeStr === slot.timeStr) {
        if (props.selectedFirst && isToday) return // 保护 start 不被取消
        times.delete('start')
        return
    }

    // 点击 end（已选中）
    if (end && end.date === slot.date && end.timeStr === slot.timeStr) {
        times.delete('end')
        return
    }

    // 设置 start/end
    if (!start) {
        times.set('start', slot)
    } else if (!end) {
        times.set('end', slot)
    } else {
        // start/end 都有了 → 默认替换 end
        times.set('end', slot)
    }
}

// 要支持跨天，hasIndex维护起来就很困难，方法就不怎么适用，改了个新的出来
// function handleTime(currentItem: any) {
//   if (currentItem.status === ETimeStatus.USED || currentItem.status === ETimeStatus.EXPIRED) return

//   // 特殊情况：autoSelectFirst 已经自动填充了 times[0]
//   if (props.autoSelectFirst && times.value.length > 0) {
//     // 如果点击的是已选的第一个 && selectedFirst=true，则不允许取消
//     if (props.selectedFirst && times.value[0] && times.value[0].timeStr === currentItem.timeStr) {
//       return
//     }

//     // 如果点击的是和 times[0] 不一样的时间 → 塞到 times[1]
//     if (!times.value[1]) {
//       times.value[1] = currentItem
//     } else {
//       // 已经有两个，替换掉第二个
//       times.value.splice(1, 1, currentItem)
//     }
//     return
//   }

//   // === 普通逻辑（autoSelectFirst = false 时走这里） ===
//   const hasIndex = times.value.findIndex((item: any) => item && item.timeStr === currentItem.timeStr)

//   // 点击的是已选项
//   if (hasIndex >= 0) {
//     if (props.selectedFirst && hasIndex === 0) {
//       return
//     }
//     times.value.splice(hasIndex, 1)
//     return
//   }

//   // 点击新项
//   if (times.value.length === 0) {
//     times.value[0] = currentItem
//   } else if (times.value.length === 1) {
//     times.value[1] = currentItem
//   } else {
//     times.value.splice(1, 1, currentItem)
//   }
// }

// 今天之前的日期不能选中
function isDateDisabled(time: any) {
    return moment(time.day).isBefore(moment().startOf('day'), 'day')
}
function handleOpenCalendar() {
    datePickerShow.value = true
    if (datePickerRef.value) {
        // 调用日期选择器的focus方法打开面板
        datePickerRef.value.focus()
    }
    // 每次打开组件时重置到今天
    resetToToday()
}
const calendar = ref<CalendarInstance>()
function changeDate(val: CalendarDateType) {
    if (!calendar.value) return
    calendar.value.selectDate(val)
}
// 选择时间
function selectCalendarDate() {
    const newDate = moment(calendarDate.value).format('YYYY-M-D')
    if (moment(calendarDate.value).isBefore(moment().startOf('day'), 'day')) {
        calendarDate.value = ''
        ElMessage.warning('请选择日期')
        return
    }
    console.log(newDate)
    // 顶部列表更新
    weeks.value = getDatesOfNextWeek(7, newDate)
    // 选中日期格式化后保存
    holdingTimeQuery.time = newDate
    // 请求接口跟新信息
    sendServer()
    datePickerShow.value = false
}

function handleConfirmTime() {
    let start = times.get('start')
    let end = times.get('end')

    if (!start) {
        ElMessage.warning(t('notice.remoteControlTime'))
        return
    }

    if (end) {
        const startMoment = moment(`${start.date} ${start.timeStr}`, 'YYYY-M-D HH:mm')
        const endMoment = moment(`${end.date} ${end.timeStr}`, 'YYYY-M-D HH:mm')
        if (startMoment.isAfter(endMoment)) {
            [start, end] = [end, start]
        }
    }

    const body = {
        timeArr: [start, end].filter(Boolean),
        startTimeStr: start.startTimeStr,
        endTimeStr: (end?.endTimeStr || start.endTimeStr),
        startDate: start.date,
        endDate: end?.date || start.date,
    }
    emitPicker('confirm', body)
    emitPicker('cancel')
}

// 点击了取消
function handleCancel() {
    emitPicker('cancel')
}

// 获取授权时间数据
async function sendServer() {
    if (serviceType.value === 'getAuthHoldingTime') {
        await sendGetAuthHoldingTime()
        initialLoading.value = false
        return
    }
    await sendGetHoldingTime()
    initialLoading.value = false
}

// 申请远控-授权时间选择
async function sendGetHoldingTime() {
    if (holdingTime.value) holdingTime.value = {}

    const { data } = await getHoldingTime(holdingTimeQuery)
    holdingTime.value = data
}

// 授权设置-授权时间选择
async function sendGetAuthHoldingTime() {
    if (holdingTime.value) holdingTime.value = {}
    const { data } = await getAuthHoldingTime(holdingTimeQuery)
    holdingTime.value = data

    if (props.autoSelectFirst && todayWeek.value === '今天') {
        filterPeriodData()
    }
}

// 从对应的时间段去找第一个status为0的数据
function getCurrentPeriodData() {
    const now = new Date()
    const hour = now.getHours()
    const minute = now.getMinutes()
    const totalMinutes = hour * 60 + minute // 当前时间的分钟数

    let period = ''
    if (totalMinutes < 480) {
        // 0:00 ~ 7:59
        period = 'night'
    } else if (totalMinutes < 720) {
        // 8:00 ~ 11:59
        period = 'am'
    } else if (totalMinutes < 1080) {
        // 12:00 ~ 17:59
        period = 'noon'
    } else {
        // 18:00 ~ 23:59
        period = 'eve'
    }
    // 从 holdingTime 对应集合取数据
    return holdingTime.value[period] || []
}

function filterPeriodData() {
    const _today = getCurrentPeriodData().find((item: any) => item.status === 0)

    if (!_today) return
    todayTimes.value = _today

    if (props.autoSelectFirst && !times.get('start')) {
        times.set('start', { ..._today, date: holdingTimeQuery.time }) // 关键：补 date
    }
}
</script>

<style lang="scss" scoped>
.calendar-box {
    @apply relative w-full h-624px flex flex-col items-center;

    .calendar-operate-box {
        @apply absolute bottom-10px right-10px flex items-center;
    }

    .calendar-head-show {
        @apply flex items-center justify-center w-full;

        .calendar-head-icon {
            @apply w-20px cursor-pointer;
        }

        .calendar-head-text {
            @apply m-x-20px text-16px text-#001832 fw-500;
        }
    }

    .calendar-day-show {
        @apply flex items-center justify-center w-40px h-40px rd-50%;
    }

    .calendar-day-show:hover {
        @apply text-#606266 bg-#e9f3fc;
    }

    .date-disabled {
        @apply text-#b5b7be! cursor-not-allowed;
    }

    .calendar-day-ok {
        @apply text-#f4faff! bg-#409eff!;
    }

    .today-time-hight {
        @apply text-#409eff b-1 b-solid b-#409eff;
    }

    :deep(.el-calendar-table td) {
        @apply b-none;
    }

    :deep(.el-calendar-day:hover) {
        @apply text-#606266 bg-#fff rd-50%;
    }

    :deep(.is-selected) {
        @apply text-#f4faff bg-#fff;
    }

    :deep(.el-calendar-day) {
        @apply flex items-center justify-center h-78px;
    }
}

.control-time-main {
    @apply w-full h-624px;
}

.week-box {
    @apply relative box-border flex items-center justify-between pr-48px w-full text-12px;

    .calendar-show {
        @apply absolute top-50% right-12px transform-translate-y--50%;

        .calendar-icon {
            @apply w-22px h-22px cursor-pointer;
        }
    }
}

.week {
    cursor: pointer;
}

.week,
.calendar {
    @apply box-border relative flex flex-col items-center justify-center w-50px h-54px;

    &:first-child {
        @apply rd-l-25rpx;
    }

    &:last-child {
        @apply rd-r-25rpx;
    }
}

.week-text {
    @apply text-14px text-#546375;
}

.week-date,
.calendar-title {
    @apply text-12px text-#b4b4b4;
}

.week__active {
    @apply rd-8px bg-#3782E7;

    &::after {
        content: "";

        @apply absolute bottom--26px left-50% translate-x--50% w-10px h-10px b-14px b-t-#3782E7
            b-r-transparent b-l-transparent b-b-transparent b-solid;
    }

    .week-text {
        @apply text-14px text-#fff!;
    }

    .week-date {
        @apply text-12px text-#fff!;
    }
}

.triangle-bottom-icon {
    @apply w-25px h-16px;
}

.main {
    @apply of-auto box-border mt-20px p-y-10px p-x-16px h-500px bg-white rd-10px;
}

.time:nth-child(n + 2) {
    @apply mt-16px;
}

.time-title {
    @apply flex items-center text-14px text-#546375 fw-500;
}

.time-icon {
    @apply mr-10px w-16px h-16px;
}

.time-icon-special {
    @apply mr-10px w-18px h-12px;
}

.time-list {
    @apply of-hidden;
}

.time-item {
    @apply float-left box-border flex justify-center items-center m-y-4px mr-16px w-96px h-32px text-14px
        text-#001832 b-2 b-solid b-#bfbfbf rd-4px cursor-pointer;

    &:nth-child(5n) {
        @apply mr-0 mb-0;
    }
}

.time-item__disabled {
    @apply text-#B0B0B0 b-#F1F1F1 bg-#F1F1F1;
}

.time-item__success {
    @apply text-white b-#3782E7 bg-#3782E7;
}

.time-item__error {
    @apply text-white b-#F63523 bg-#F63523;
}

.time-hint-characteristic {
    @apply ml-20px w-14px h-14px rd-8px;
}

.time-hint-characteristic__success {
    @apply bg-#3782E7;
}

.time-hint-characteristic__error {
    @apply bg-#F63523;
}

.time-hint-characteristic__default {
    @apply b-2 b-solid b-#BFBFBF;
}

.time-hint-characteristic__disabled {
    @apply b-2 b-solid b-#F1F1F1 bg-#F1F1F1;
}

.footer-operate-box {
    @apply flex justify-end pt-10px w-full;
}
</style>
