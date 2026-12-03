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

// Acepta una invitacion recibida por mail. NO usa workspaceMiddleware
// porque quien acepta todavia no es miembro: el invite_token es la
// credencial (valida el workspace y el email en el service).
// Se declara antes que las rutas con :workspace_id para que Express
// no capture "invitations" como un workspace_id.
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

// Solo owners o admins pueden invitar a nuevas personas al workspace.
workspace_router.post(
    '/:workspace_id/invitations',
    authMiddleware,
    workspaceMiddleware(['owner', 'admin']),
    createWorkspaceInvitation
)

export default workspace_router
