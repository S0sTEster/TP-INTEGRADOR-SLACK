import ENVIRONMENT from "../config/environment.config.js"
import mailer_transporter from "../config/mailer.config.js"
import user_repository from "../repositories/user.repository.js"
import { compareHash, generateHash } from "../utils/bcrypt.util.js"
import ServerError from "../utils/error.util.js"
import jwt from 'jsonwebtoken'

export async function register(request, response) {

    console.log("[REGISTER]", request.body)
    const { username, email, password } = request.body

    if (!username || !email || !password) {
        throw new ServerError(
            "Email, password and username is required",
            400
        )
    }

    if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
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


    const verify_email_token = jwt.sign(
        {
            email: email
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        {
            expiresIn: '7d'
        }
    )

    try {
        await mailer_transporter.sendMail(
            {
                to: email,
                from: ENVIRONMENT.GMAIL_USER,
                subject: "Verifica tu cuenta",
                html: `
                    <body>
                        <h1>Bienvenido a nuestra plataforma</h1>
                        <p>Necesitamos verificar este correo electronico</p>
                        <a href='${ENVIRONMENT.URL_BACKEND}/api/auth/verify-email/${verify_email_token}'>
                        Click aqui para verifcar tu cuenta
                        </a>
                    </body>
                `
            }
        )
    } catch (email_error) {
        console.log('[REGISTER][EMAIL ERROR]', email_error)
        // Si el correo no se pudo enviar, borramos el usuario recien creado
        // para que el email no quede bloqueado como "ya usado" en un reintento.
        await user_repository.deleteById(created_user._id)
        throw new ServerError(
            'No se pudo enviar el correo de verificacion. Por favor intenta registrarte nuevamente.',
            503
        )
    }

    return response.status(201).send({
        ok: true,
        status: 201,
        message: "User registered successfully"
    })
}


export async function login(request, response) {
    const { email, password } = request.body;
    if (
        !email || !password || typeof email !== "string" || typeof password !== "string"
    ) {
        throw new ServerError(
            "Email and password are required",
            400
        );
    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { 
        throw new ServerError(
            "Email is incorrect",
            400
        );
    }

    const user = await user_repository.getByEmail(email)

    if (!user) {
        throw new ServerError(
            "Invalid email or password",
            401
        );
    }

    const isPasswordValid = await compareHash(password, user.password); 
    if (!isPasswordValid) {
        throw new ServerError(
            "Invalid email or password",
            401
        );
    }


    if(!user.email_verificado){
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


    return response.status(200).send({
        ok: true,
        message: "You have logged in successfully",
        status: 200,
        data: {
            auth_token
        }
    });
}


export async function verifyEmail (request, response){
    const {verify_email_token} = request.params
    const {email} = jwt.verify(
        verify_email_token,
        ENVIRONMENT.JWT_SECRET_KEY
    )

    const user_found = await user_repository.getByEmail(email)

    if(!user_found){
        throw new ServerError('Usuario no encontrado', 404)
    }

    if(!user_found.activo){
        throw new ServerError('Usuario esta desactivado de la plataforma, contactate con soporte si consideras que esto es un error', 403)
    }

    if(user_found.email_verificado){
        throw new ServerError('Ya estas verificado', 400)
    }

    await user_repository.updateById(
        user_found._id, 
        {
            email_verificado: true
        }
    )

    return response.status(200).send(
        {
            ok: true, 
            status: 200,
            message: 'Usuario verificado exitosamente'
        }
    )
}
