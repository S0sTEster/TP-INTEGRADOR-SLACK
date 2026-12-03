// Nombre del usuario actual, a partir del JWT guardado en localStorage.
// El token de autenticacion trae { id, name, email } en su payload.

function decode_jwt_payload(auth_token) {
    const payload_segment = auth_token.split('.')[1]

    if (!payload_segment) {
        return null
    }

    try {
        // El JWT usa base64url: normalizamos los caracteres y el padding.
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


// Devuelve el nombre del usuario logueado, o '' si no se puede leer.
export function get_current_user_name() {
    const auth_token = localStorage.getItem('auth_token')

    if (!auth_token) {
        return ''
    }

    const payload = decode_jwt_payload(auth_token)

    return payload?.name || ''
}
