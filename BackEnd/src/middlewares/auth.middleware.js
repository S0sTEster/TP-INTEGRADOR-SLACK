import jwt from 'jsonwebtoken'
import ENVIRONMENT from '../config/environment.config.js'
import ServerError from '../utils/error.util.js'

function authMiddleware (request, response, next){
    try{
        const auth_header = request.headers.authorization

        let auth_token = null

        if(auth_header){
            auth_token = auth_header.split(' ')[1]
            if(!auth_token){
                throw new ServerError('Auth header is malformed', 400)
            }
        }
        else{
            auth_token = request.query?.auth_token
            if(!auth_token){
                throw new ServerError('Auth header is requered', 400)
            }
        }

        const {id, name, email} = jwt.verify(auth_token, ENVIRONMENT.JWT_SECRET_KEY)

        request.user = {
            id: id,
            name: name,
            email: email
        }

        next()
    }
    catch(error){
        if(
            error instanceof jwt.JsonWebTokenError
            ||
            error instanceof jwt.NotBeforeError
            ||
            error instanceof jwt.TokenExpiredError
        ){
            return response.status(401).send({
                ok:false,
                status: 401,
                message: 'Auth token is invalid!'
            })
        }

        if(error.status){
            return response.status(error.status).send(
                {
                    ok: false,
                    status: error.status,
                    message: error.message
                }
            )
        }

        console.log('[Middleware de Error]:', error)
        return response.status(500).send(
            {
                ok: false,
                status: 500,
                message: 'Internal server error'
            }
        )
    }
}

export default authMiddleware
