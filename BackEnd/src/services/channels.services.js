import channel_repository from "../repositories/channel.repository.js"
import channel_message_repository from "../repositories/channelMessage.repository.js"
import ServerError from "../utils/error.util.js"

/**
 * Valida los datos de un canal (nombre y descripcion).
 *
 * @param {string} name
 * @param {string|undefined} description
 * @throws {ServerError}
 */
function validate_channel_data(name, description) {
    if (typeof name !== 'string' || !name.trim()) {
        throw new ServerError('El nombre del canal es obligatorio', 400)
    }

    if (name.trim().length > 30) {
        throw new ServerError('El nombre del canal no puede superar los 30 caracteres', 400)
    }

    if (description !== undefined && description !== null && typeof description !== 'string') {
        throw new ServerError('La descripcion del canal debe ser un texto', 400)
    }

    if (description && description.trim().length > 1000) {
        throw new ServerError('La descripcion del canal no puede superar los 1000 caracteres', 400)
    }
}

/**
 * Crea un canal dentro de un workspace.
 *
 * @param {object} params
 * @param {string} params.workspace_id
 * @param {string} params.name
 * @param {string} [params.description]
 * @returns {Promise<object>} Canal creado
 * @throws {ServerError}
 */
export async function create_channel({ workspace_id, name, description }) {
    validate_channel_data(name, description)

    const channel_created = await channel_repository.createChannel(
        name.trim(),
        description?.trim(),
        workspace_id
    )

    return channel_created
}

/**
 * Devuelve la lista de canales de un workspace (id, nombre y descripcion),
 * aplanados para que el frontend los consuma directamente.
 *
 * @param {string} workspace_id
 * @returns {Promise<Array<{ channel_id: string, channel_name: string, channel_description: string }>>}
 */
export async function get_channels_by_workspace_id(workspace_id) {
    const channels = await channel_repository.getAllChannelsByWorkpaceId(workspace_id)

    return channels
        .filter((channel) => channel)
        .map((channel) => ({
            channel_id: channel._id,
            channel_name: channel.nombre,
            channel_description: channel.descripcion
        }))
}

/**
 * Valida que el canal exista y pertenezca al workspace indicado.
 * Evita leer o escribir mensajes de canales ajenos cambiando el id en la URL.
 *
 * @param {string} workspace_id
 * @param {string} channel_id
 * @returns {Promise<object>} Canal encontrado
 * @throws {ServerError}
 */
async function get_channel_or_fail(workspace_id, channel_id) {
    const channel_selected = await channel_repository.getChannelById(channel_id)

    if (!channel_selected) {
        throw new ServerError('Canal no encontrado', 404)
    }

    if (String(channel_selected.fk_id_espacio_trabajo) !== String(workspace_id)) {
        throw new ServerError('El canal no pertenece a este espacio de trabajo', 404)
    }

    return channel_selected
}

/**
 * Valida el contenido de un mensaje.
 *
 * @param {string} contenido
 * @throws {ServerError}
 */
function validate_message_content(contenido) {
    if (typeof contenido !== 'string' || !contenido.trim()) {
        throw new ServerError('El mensaje no puede estar vacio', 400)
    }

    if (contenido.trim().length > 2000) {
        throw new ServerError('El mensaje no puede superar los 2000 caracteres', 400)
    }
}

/**
 * Devuelve los mensajes de un canal (orden ascendente) con un DTO plano.
 * Cada mensaje indica si es propio del usuario que hace la peticion.
 *
 * @param {object} params
 * @param {string} params.workspace_id
 * @param {string} params.channel_id
 * @param {string} params.requester_id
 * @returns {Promise<Array<{ message_id: string, contenido: string, nombre_autor: string, fecha_creacion: Date, es_propio: boolean }>>}
 * @throws {ServerError}
 */
export async function get_channel_messages({ workspace_id, channel_id, requester_id }) {
    await get_channel_or_fail(workspace_id, channel_id)

    const messages = await channel_message_repository.getMessagesByChannelId(channel_id)

    return messages.map((message) => ({
        message_id: message._id,
        contenido: message.contenido,
        nombre_autor: message.nombre_autor,
        fecha_creacion: message.fecha_creacion,
        es_propio: String(message.fk_id_usuario) === String(requester_id)
    }))
}

/**
 * Crea un mensaje dentro de un canal.
 *
 * @param {object} params
 * @param {string} params.workspace_id
 * @param {string} params.channel_id
 * @param {string} params.contenido
 * @param {string} params.author_id
 * @param {string} params.author_name
 * @returns {Promise<object>} Mensaje creado (DTO plano)
 * @throws {ServerError}
 */
export async function create_channel_message({ workspace_id, channel_id, contenido, author_id, author_name }) {
    await get_channel_or_fail(workspace_id, channel_id)
    validate_message_content(contenido)

    const message_created = await channel_message_repository.createMessage(
        contenido.trim(),
        channel_id,
        author_id,
        author_name
    )

    return {
        message_id: message_created._id,
        contenido: message_created.contenido,
        nombre_autor: message_created.nombre_autor,
        fecha_creacion: message_created.fecha_creacion,
        es_propio: true
    }
}
