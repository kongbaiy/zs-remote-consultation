import moment from 'moment'

export function getDatesOfNextWeek(days: number = 7, date?: string) {
    const today = date ? new Date(date.replaceAll('-', '/')) : new Date()
    const dates = []

    for (let i = 0; i < days; i++) {
        const date = new Date(today)
        date.setDate(today.getDate() + i) // 在当前日期基础上增加天数

        const y = date.getFullYear()
        const m = date.getMonth() + 1
        const d = date.getDate()

        dates.push({
            week: moment().isSame(moment(date), 'day') ? '今天' : getDayOfWeek(date),
            date: `${y}-${m}-${d}`,
            y,
            m,
            d,
        })
    }

    return dates
}

export function getDayOfWeek(date: Date) {
    const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

    return days[date.getDay()]
}

export function getDaysInMonth(year: number, month: number) {
    return new Date(year, month, 0).getDate()
}

export function calendar(year: number) {
    const years = []
    const months = 12

    for (let i = 0; i < months; i++) {
        const days = getDaysInMonth(year, i + 1)
        const _year = []

        for (let d = 0; d < days; d++) {
            const _month = i + 1
            const _day = d + 1

            _year.push({
                date: `${year}-${_month}-${_day}`,
                year,
                month: _month,
                day: _day,
            })
        }

        years.push(_year)
    }

    return years
}

export function getAllDatesOfCurrentMonth(year: number, month: number) {
    const today = new Date(year, month)
    const dates = []
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()

    for (let day = 1; day <= lastDayOfMonth; day++) {
        dates.push(new Date(today.getFullYear(), today.getMonth(), day))
    }

    return dates
}
