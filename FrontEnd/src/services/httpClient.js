import { getAuthToken } from './session.service'

const API_URL = import.meta.env.VITE_APP_URL_BACKEND

const NETWORK_ERROR_MESSAGE = 'No se pudo conectar con el servidor. Revisa tu conexion e intenta de nuevo.'
const INVALID_RESPONSE_MESSAGE = 'El servidor devolvio una respuesta invalida.'


export function buildApiUrl(path) {
    return API_URL + path
}


export async function apiRequest(path, { method = 'GET', body, authenticated = false } = {}) {
    const headers = {}

    if (authenticated) {
        headers['Authorization'] = `bearer ${getAuthToken()}`
    }

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json'
    }

    let response_http

    try {
        response_http = await fetch(
            buildApiUrl(path),
            {
                method,
                headers,
                body: body !== undefined ? JSON.stringify(body) : undefined
            }
        )
    }
    catch {
        throw new Error(NETWORK_ERROR_MESSAGE)
    }

    let response_body

    try {
        response_body = await response_http.json()
    }
    catch {
        throw new Error(INVALID_RESPONSE_MESSAGE)
    }

    if (!response_body.ok) {
        throw new Error(response_body.message)
    }

    return response_body
}