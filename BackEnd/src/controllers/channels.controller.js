import {
    create_channel,
    get_channels_by_workspace_id,
    get_channel_messages,
    create_channel_message
} from "../services/channels.services.js"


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
            // authMiddleware deja el usuario del token en request.user.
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
