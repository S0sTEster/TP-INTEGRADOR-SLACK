import {
    register_user,
    login_user,
    verify_user_email,
    resend_user_verification_email,
    send_user_password_reset_email,
    reset_user_password
} from "../services/auth.services.js"


export async function register(request, response) {
    console.log("[REGISTER]", request.body)

    await register_user(request.body)

    return response.status(201).send({
        ok: true,
        status: 201,
        message: "User registered successfully"
    })
}


export async function login(request, response) {
    const { auth_token } = await login_user(request.body)

    return response.status(200).send({
        ok: true,
        message: "You have logged in successfully",
        status: 200,
        data: {
            auth_token
        }
    });
}


export async function verifyEmail(request, response) {
    const verify_email_token = request.query.verification_token || request.params.verify_email_token

    await verify_user_email(verify_email_token)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Usuario verificado exitosamente'
        }
    )
}


export async function resendVerificationEmail(request, response) {
    await resend_user_verification_email(request.params.email)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Se enviará un mail con los pasos para verificar en caso de que la cuenta sea real.'
        }
    )
}


export async function forgotPassword(request, response) {
    await send_user_password_reset_email(request.body.email)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Si el correo está registrado, te enviaremos un enlace para restablecer tu contraseña.'
        }
    )
}


export async function resetPassword(request, response) {
    const { reset_token, password } = request.body

    await reset_user_password(
        {
            reset_password_token: reset_token,
            password: password
        }
    )

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Tu contraseña fue restablecida exitosamente. Ya podés iniciar sesión con la nueva contraseña.'
        }
    )
}
