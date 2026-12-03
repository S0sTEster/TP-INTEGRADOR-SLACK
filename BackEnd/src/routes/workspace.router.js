import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import workspaceMiddleware from '../middlewares/workspace.middleware.js'
import {
    createWorkspace,
    getAllWorkspaces,
    getWorkspaceById,
    getWorkspaceMembers,
    updateWorkspace,
    deleteWorkspace,
    createWorkspaceInvitation,
    acceptWorkspaceInvitation
} from '../controllers/workspace.controller.js'

const workspace_router = express.Router()

workspace_router.post(
    '/invitations/accept',
    authMiddleware,
    acceptWorkspaceInvitation
)

workspace_router.post(
    '/',
    authMiddleware,
    createWorkspace
)

workspace_router.get(
    '/',
    authMiddleware,
    getAllWorkspaces
)

workspace_router.get(
    '/:workspace_id',
    authMiddleware,
    workspaceMiddleware([]),
    getWorkspaceById
)

workspace_router.get(
    '/:workspace_id/members',
    authMiddleware,
    workspaceMiddleware([]),
    getWorkspaceMembers
)

workspace_router.delete(
    '/:workspace_id',
    authMiddleware,
    workspaceMiddleware(['owner']),
    deleteWorkspace
)

workspace_router.put(
    '/:workspace_id',
    authMiddleware,
    workspaceMiddleware(['owner', 'admin']),
    updateWorkspace
)

workspace_router.post(
    '/:workspace_id/invitations',
    authMiddleware,
    workspaceMiddleware(['owner', 'admin']),
    createWorkspaceInvitation
)

export default workspace_router
