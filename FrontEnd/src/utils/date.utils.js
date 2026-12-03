export function format_message_time(date) {
    return new Date(date).toLocaleTimeString(
        'es-AR',
        { hour: 'numeric', minute: '2-digit' }
    )
}


export function get_day_key(date) {
    const parsed_date = new Date(date)
    return `${parsed_date.getFullYear()}-${parsed_date.getMonth()}-${parsed_date.getDate()}`
}


export function get_day_label(date) {
    const message_date = new Date(date)
    message_date.setHours(0, 0, 0, 0)

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const day_in_ms = 24 * 60 * 60 * 1000
    const difference_in_days = Math.round((today - message_date) / day_in_ms)

    if (difference_in_days === 0) {
        return 'Hoy'
    }

    if (difference_in_days === 1) {
        return 'Ayer'
    }

    return message_date.toLocaleDateString(
        'es-AR',
        { weekday: 'long', day: 'numeric', month: 'long' }
    )
}