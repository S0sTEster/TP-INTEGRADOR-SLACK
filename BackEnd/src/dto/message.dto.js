export function map_message_dto(message, requester_id) {
    return {
        message_id: message._id,
        contenido: message.contenido,
        nombre_autor: message.nombre_autor,
        fecha_creacion: message.fecha_creacion,
        es_propio: String(message.fk_id_usuario) === String(requester_id)
    }
}
