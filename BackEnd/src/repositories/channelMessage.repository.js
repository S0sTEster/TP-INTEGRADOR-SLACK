import ChannelMessage from "../models/channelMessage.model.js"

class ChannelMessageRepository {
    async createMessage(contenido, channel_id, user_id, author_name) {
        const result = await ChannelMessage.create(
            {
                contenido: contenido,
                fk_id_canal: channel_id,
                fk_id_usuario: user_id,
                nombre_autor: author_name
            }
        )
        return result
    }

    async getMessagesByChannelId(channel_id) {
        const result = await ChannelMessage
            .find({ fk_id_canal: channel_id })
            .sort({ fecha_creacion: 'asc' })
            .limit(200)
        return result
    }

    // Elimina todos los mensajes de los canales indicados (usado al borrar
    // un workspace completo).
    async deleteAllByChannelIds(channel_ids) {
        const result = await ChannelMessage.deleteMany(
            { fk_id_canal: { $in: channel_ids } }
        )
        return result
    }
}

const channel_message_repository = new ChannelMessageRepository()
export default channel_message_repository
