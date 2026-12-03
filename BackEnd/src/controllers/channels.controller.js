import {
    create_channel,
    get_channels_by_workspace_id,
    get_channel_messages,
    create_channel_message,
    get_channel_or_fail
} from "../services/channels.services.js"
import { subscribeToMessageCreated } from "../events/messageEvents.js"


export async function createChannel(request, response) {
    const { workspace_id } = request.params

    const channel_created = await create_channel(
        {
            workspace_id,
            name: request.body?.name,
            description: request.body?.description
        }
    )

    return response.status(201).send(
        {
            ok: true,
            status: 201,
            message: 'Canal creado correctamente',
            data: {
                channel_created
            }
        }
    )
}


export async function getChannels(request, response) {
    const { workspace_id } = request.params

    const channels = await get_channels_by_workspace_id(workspace_id)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Canales obtenidos correctamente',
            data: {
                channels
            }
        }
    )
}


export async function getChannelMessages(request, response) {
    const { workspace_id, channel_id } = request.params

    const messages = await get_channel_messages(
        {
            workspace_id,
            channel_id,
            requester_id: request.user.id
        }
    )

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Mensajes obtenidos correctamente',
            data: {
                messages
            }
        }
    )
}


function map_message_dto(message, requester_id) {
    return {
        message_id: message._id,
        contenido: message.contenido,
        nombre_autor: message.nombre_autor,
        fecha_creacion: message.fecha_creacion,
        es_propio: String(message.fk_id_usuario) === String(requester_id)
    }
}

export async function streamChannelMessages(request, response) {
    const { workspace_id, channel_id } = request.params

    await get_channel_or_fail(workspace_id, channel_id)

    response.set(
        {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            Connection: 'keep-alive'
        }
    )
    response.flushHeaders()

    response.write(': conectado\n\n')

    const unsubscribe = subscribeToMessageCreated((payload) => {
        if (String(payload.channel_id) !== String(channel_id)) {
            return
        }

        try {
            response.write(`data: ${JSON.stringify(map_message_dto(payload.message, request.user.id))}\n\n`)
        }
        catch (error) {
        }
    })

    const heartbeat_id = setInterval(
        () => {
            try {
                response.write(': ping\n\n')
            }
            catch (error) {
            }
        },
        25000
    )

    request.on('close', () => {
        clearInterval(heartbeat_id)
        unsubscribe()
    })
}


export async function createChannelMessage(request, response) {
    const { workspace_id, channel_id } = request.params

    const message_created = await create_channel_message(
        {
            workspace_id,
            channel_id,
            contenido: request.body?.contenido,
            author_id: request.user.id,
            author_name: request.user.name
        }
    )

    return response.status(201).send(
        {
            ok: true,
            status: 201,
            message: 'Mensaje enviado correctamente',
            data: {
                message_created
            }
        }
    )
}
