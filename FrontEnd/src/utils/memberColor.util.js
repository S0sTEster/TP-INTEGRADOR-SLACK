export const MEMBER_COLORS = [
    '#36c5f0',
    '#2eb67d',
    '#ecb22e',
    '#e01e5a',
    '#611f69',
    '#1264a3'
]


export function get_member_color(member_name) {
    let hash = 0
    for (const char of member_name) {
        hash = (hash * 31 + char.charCodeAt(0)) % MEMBER_COLORS.length
    }
    return MEMBER_COLORS[hash]
}
