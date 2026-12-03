const AUTH_TOKEN_KEY = 'auth_token'
const REDIRECT_AFTER_LOGIN_KEY = 'redirect_after_login'
const PENDING_INVITE_KEY = 'pending_invite_token'


export function getAuthToken() {
    return localStorage.getItem(AUTH_TOKEN_KEY)
}


export function setAuthToken(auth_token) {
    localStorage.setItem(AUTH_TOKEN_KEY, auth_token)
}


export function setRedirectAfterLogin(path) {
    sessionStorage.setItem(REDIRECT_AFTER_LOGIN_KEY, path)
}


export function consumeRedirectAfterLogin() {
    const path = sessionStorage.getItem(REDIRECT_AFTER_LOGIN_KEY)

    if (path) {
        sessionStorage.removeItem(REDIRECT_AFTER_LOGIN_KEY)
    }

    return path
}


export function setPendingInviteToken(invite_token) {
    sessionStorage.setItem(PENDING_INVITE_KEY, invite_token)
}


export function consumePendingInviteToken() {
    const invite_token = sessionStorage.getItem(PENDING_INVITE_KEY)

    if (invite_token) {
        sessionStorage.removeItem(PENDING_INVITE_KEY)
    }

    return invite_token
}