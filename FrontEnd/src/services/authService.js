import { apiRequest } from './httpClient'


export async function login(email, password) {
    return apiRequest(
        '/api/auth/login',
        {
            method: 'POST',
            body: { email, password }
        }
    )
}


export async function verifyEmail(verification_token) {
    return apiRequest(
        '/api/auth/verify-email?verification_token=' + encodeURIComponent(verification_token)
    )
}


export async function resendVerificationEmail(email) {
    return apiRequest(
        '/api/auth/verify-email/' + encodeURIComponent(email) + '/resend'
    )
}


export async function forgotPassword(email) {
    return apiRequest(
        '/api/auth/forgot-password',
        {
            method: 'POST',
            body: { email }
        }
    )
}


export async function resetPassword(reset_token, password) {
    return apiRequest(
        '/api/auth/reset-password',
        {
            method: 'POST',
            body: { reset_token, password }
        }
    )
}


export async function register(username, email, password) {
    return apiRequest(
        '/api/auth/register',
        {
            method: 'POST',
            body: { username, email, password }
        }
    )
}