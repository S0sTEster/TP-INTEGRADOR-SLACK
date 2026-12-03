import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import workspaceMiddleware from '../middlewares/workspace.middleware.js'
import {
    createChannel,
    getChannels,
    getChannelMessages,
    createChannelMessage,
    streamChannelMessages
} from '../controllers/channels.controller.js'

const channel_router = express.Router({ mergeParams: true })

channel_router.get(
    '/',
    authMiddleware,
    workspaceMiddleware([]),
    getChannels
)

channel_router.post(
    '/',
    authMiddleware,
    workspaceMiddleware(['owner', 'admin']),
    createChannel
)

channel_router.get(
    '/:channel_id/messages',
    authMiddleware,
    workspaceMiddleware([]),
    getChannelMessages
)

channel_router.get(
    '/:channel_id/messages/stream',
    authMiddleware,
    workspaceMiddleware([]),
    streamChannelMessages
)

channel_router.post(
    '/:channel_id/messages',
    authMiddleware,
    workspaceMiddleware([]),
    createChannelMessage
)

export default channel_router
