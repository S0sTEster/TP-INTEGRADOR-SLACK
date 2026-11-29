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
