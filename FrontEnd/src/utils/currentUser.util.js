
function decode_jwt_payload(auth_token) {
    const payload_segment = auth_token.split('.')[1]

    if (!payload_segment) {
        return null
    }

    try {
        const base64 = payload_segment
            .replace(/-/g, '+')
            .replace(/_/g, '/')
            .padEnd(Math.ceil(payload_segment.length / 4) * 4, '=')

        return JSON.parse(atob(base64))
    }
    catch {
        return null
    }
}


export function get_current_user_name() {
    const auth_token = localStorage.getItem('auth_token')

    if (!auth_token) {
        return ''
    }

    const payload = decode_jwt_payload(auth_token)

    return payload?.name || ''
}
