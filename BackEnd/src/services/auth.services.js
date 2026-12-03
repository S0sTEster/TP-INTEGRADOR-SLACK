import ENVIRONMENT from "../config/environment.config.js"
import mailer_transporter from "../config/mailer.config.js"
import user_repository from "../repositories/user.repository.js"
import { compareHash, generateHash } from "../utils/bcrypt.util.js"
import ServerError from "../utils/error.util.js"
import { build_verification_email } from "../utils/email-templates/verification-email.template.js"
import { build_reset_password_email } from "../utils/email-templates/reset-password-email.template.js"
import jwt from "jsonwebtoken"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function generate_verification_token(email) {
    return jwt.sign(
        {
            email: email
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        {
            expiresIn: '7d'
        }
    )
}

async function send_verification_email(username, email) {
    const verify_email_token = generate_verification_token(email)

    const verify_email_url = `${ENVIRONMENT.URL_FRONTEND}/verify-email?verification_token=${verify_email_token}`

    const { subject, text, html } = build_verification_email(
        {
            username: username,
            email: email,
            verify_email_url: verify_email_url
        }
    )

    await mailer_transporter.sendMail(
        {
            to: email,
            from: ENVIRONMENT.GMAIL_USER,
            subject: subject,
            text: text,
            html: html
        }
    )
}

function generate_password_reset_token(email) {
    return jwt.sign(
        {
            email: email,
            purpose: 'password_reset'
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        {
            expiresIn: '1h'
        }
    )
}

async function send_password_reset_email(username, email) {
    const reset_password_token = generate_password_reset_token(email)

    const reset_password_url = `${ENVIRONMENT.URL_FRONTEND}/reset-password?reset_token=${reset_password_token}`

    const { subject, text, html } = build_reset_password_email(
        {
            username: username,
            email: email,
            reset_password_url: reset_password_url
        }
    )

    await mailer_transporter.sendMail(
        {
            to: email,
            from: ENVIRONMENT.GMAIL_USER,
            subject: subject,
            text: text,
            html: html
        }
    )
}

export async function register_user({ username, email, password }) {
    if (!username || !email || !password) {
        throw new ServerError(
            "Email, password and username is required",
            400
        )
    }

    if (password.length < 8) {
        throw new ServerError('La contraseña debe tener al menos 8 caracteres', 400)
    }

    if (!EMAIL_REGEX.test(email)) {
        throw new ServerError(
            "Email is incorrect",
            400
        )
    }

    const user_already_exist = await user_repository.getByEmail(email)
    if (user_already_exist) {
        throw new ServerError(
            'Email is already used',
            400
        )
    }

    const password_hash = await generateHash(password)

    const created_user = await user_repository.create(username, email, password_hash)

    try {
        await send_verification_email(username, email)
    } catch (email_error) {
        console.log('[REGISTER][EMAIL ERROR]', email_error)
        await user_repository.deleteById(created_user._id)
        throw new ServerError(
            'No se pudo enviar el correo de verificacion. Por favor intenta registrarte nuevamente.',
            503
        )
    }
}

export async function login_user({ email, password }) {
    if (
        !email || !password || typeof email !== "string" || typeof password !== "string"
    ) {
        throw new ServerError(
            "Email and password are required",
            400
        )
    }

    if (!EMAIL_REGEX.test(email)) {
        throw new ServerError(
            "Email is incorrect",
            400
        )
    }

    const user = await user_repository.getByEmail(email)

    if (!user) {
        throw new ServerError(
            "Invalid email or password",
            401
        )
    }

    const is_password_valid = await compareHash(password, user.password)
    if (!is_password_valid) {
        throw new ServerError(
            "Invalid email or password",
            401
        )
    }

    if (!user.email_verificado) {
        throw new ServerError(
            'Email no verificado',
            403
        )
    }

    const auth_token = jwt.sign(
        {
            id: user._id,
            name: user.nombre,
            email: user.email
        },
        ENVIRONMENT.JWT_SECRET_KEY
    )

    return {
        auth_token: auth_token
    }
}

export async function verify_user_email(verify_email_token) {
    if (!verify_email_token) {
        throw new ServerError('Token de verificacion requerido', 400)
    }

    let decoded_token

    try {
        decoded_token = jwt.verify(
            verify_email_token,
            ENVIRONMENT.JWT_SECRET_KEY
        )
    } catch (token_error) {
        throw new ServerError('El enlace de verificacion es invalido o expiro', 400)
    }

    const { email } = decoded_token

    const user_found = await user_repository.getByEmail(email)

    if (!user_found) {
        throw new ServerError('Usuario no encontrado', 404)
    }

    if (!user_found.activo) {
        throw new ServerError('Usuario esta desactivado de la plataforma, contactate con soporte si consideras que esto es un error', 403)
    }

    if (user_found.email_verificado) {
        throw new ServerError('Ya estas verificado', 400)
    }

    await user_repository.updateById(
        user_found._id,
        {
            email_verificado: true
        }
    )
}

export async function resend_user_verification_email(email) {
    if (!email) {
        throw new ServerError('Email es requerido', 400)
    }

    if (!EMAIL_REGEX.test(email)) {
        throw new ServerError('Email is incorrect', 400)
    }

    const user_found = await user_repository.getByEmail(email)

    if (user_found && user_found.activo && !user_found.email_verificado) {
        try {
            await send_verification_email(user_found.email)
        } catch (email_error) {
            console.log('[RESEND VERIFICATION EMAIL][EMAIL ERROR]', email_error)
        }
    }
}

export async function send_user_password_reset_email(email) {
    if (!email) {
        throw new ServerError('Email es requerido', 400)
    }

    if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
        throw new ServerError('Email is incorrect', 400)
    }

    const user_found = await user_repository.getByEmail(email)

    if (user_found && user_found.activo) {
        try {
            await send_password_reset_email(user_found.nombre, user_found.email)
        } catch (email_error) {
            console.log('[FORGOT PASSWORD][EMAIL ERROR]', email_error)
        }
    }
}

export async function reset_user_password({ reset_password_token, password }) {
    if (!reset_password_token) {
        throw new ServerError('Token de restablecimiento requerido', 400)
    }

    if (!password || typeof password !== 'string') {
        throw new ServerError('La nueva contraseña es requerida', 400)
    }

    if (password.length < 8) {
        throw new ServerError('La contraseña debe tener al menos 8 caracteres', 400)
    }

    let decoded_token

    try {
        decoded_token = jwt.verify(
            reset_password_token,
            ENVIRONMENT.JWT_SECRET_KEY
        )
    } catch (token_error) {
        throw new ServerError('El enlace de restablecimiento es invalido o expiro', 400)
    }

    if (decoded_token.purpose !== 'password_reset') {
        throw new ServerError('El enlace de restablecimiento es invalido', 400)
    }

    const { email } = decoded_token

    const user_found = await user_repository.getByEmail(email)

    if (!user_found) {
        throw new ServerError('Usuario no encontrado', 404)
    }

    if (!user_found.activo) {
        throw new ServerError('Usuario esta desactivado de la plataforma, contactate con soporte si consideras que esto es un error', 403)
    }

    const password_hash = await generateHash(password)

    await user_repository.updateById(
        user_found._id,
        {
            password: password_hash
        }
    )
}
