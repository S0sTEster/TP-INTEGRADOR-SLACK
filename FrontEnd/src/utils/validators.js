export function validateLoginForm({ email, password }) {
    if (!email.trim() || !password.trim()) {
        return 'Completá todos los campos para poder iniciar sesión.'
    }

    return ''
}


export function validateRegisterForm({ name, email, password }) {
    if (
        !name.trim()
        || !email.trim()
        || !password.trim()
    ) {
        return 'Completá todos los campos para poder registrarte.'
    }

    if (password.length < 8) {
        return 'La contraseña debe tener al menos 8 caracteres.'
    }

    return ''
}


export function validateResetPasswordForm({ password, confirmPassword }) {
    if (!password.trim() || !confirmPassword.trim()) {
        return 'Completá ambos campos para restablecer tu contraseña.'
    }

    if (password !== confirmPassword) {
        return 'Las contraseñas no coinciden.'
    }

    if (password.length < 8) {
        return 'La contraseña debe tener al menos 8 caracteres.'
    }

    return ''
}


export function validateRequiredEmail(email, message) {
    if (!email.trim()) {
        return message
    }

    return ''
}


export function validateRequiredName(name, message) {
    if (!name.trim()) {
        return message
    }

    return ''
}