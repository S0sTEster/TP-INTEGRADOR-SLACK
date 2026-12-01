function errorHandlerMiddleware(error, request, response, next) {

    if (error.status) {
        return response.status(error.status).send(
            {
                ok: false,
                status: error.status,
                message: error.message
            }
        )
    }

    if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors || {})
            .map((validation_error) => validation_error.message)

        const has_invalid_id = messages.some(
            (message) => message.includes('Cast to ObjectId failed')
        )

        return response.status(400).send(
            {
                ok: false,
                status: 400,
                message: has_invalid_id
                    ? 'El identificador enviado no es valido'
                    : (messages.join('. ') || 'Datos invalidos')
            }
        )
    }

    if (error.name === 'CastError') {
        return response.status(400).send(
            {
                ok: false,
                status: 400,
                message: `El valor enviado para '${error.path}' no es valido`
            }
        )
    }

    else {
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

export default errorHandlerMiddleware
