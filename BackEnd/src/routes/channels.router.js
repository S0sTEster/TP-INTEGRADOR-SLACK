import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import workspaceMiddleware from '../middlewares/workspace.middleware.js'
import {
    createChannel,
    getChannels,
    getChannelMessages,
    createChannelMessage
} from '../controllers/channels.controller.js'

const channel_router = express.Router({ mergeParams: true })

// Listar canales: cualquier miembro del workspace.
channel_router.get(
    '/',
    authMiddleware,
    workspaceMiddleware([]),
    getChannels
)

// Crear canal: solo owners o admins del workspace.
channel_router.post(
    '/',
    authMiddleware,
    workspaceMiddleware(['owner', 'admin']),
    createChannel
)

// Leer mensajes de un canal: cualquier miembro del workspace.
channel_router.get(
    '/:channel_id/messages',
    authMiddleware,
    workspaceMiddleware([]),
    getChannelMessages
)

// Enviar un mensaje a un canal: cualquier miembro del workspace.
channel_router.post(
    '/:channel_id/messages',
    authMiddleware,
    workspaceMiddleware([]),
    createChannelMessage
)

export default channel_router
