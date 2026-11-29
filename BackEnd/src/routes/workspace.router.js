import express from 'express'
import workspace_repository from '../repositories/workspace.repository.js'
import member_repository from '../repositories/member.repository.js'
import authMiddleware from '../middlewares/auth.middleware.js'
import workspaceMiddleware from '../middlewares/workspace.middleware.js'

const workspace_router = express.Router()

workspace_router.post(
    '/',
    authMiddleware,
    async (request, response) => {
        console.log('[CREATE WORKSPACE]', request.user)
        const { name, description } = request.body

        const workspace_created = await workspace_repository.createWorkspace(name, description)
        const owner_membership = await member_repository.create(
            request.user.id,
            workspace_created._id,
            'owner'
        )

        return response.status(201).send(
            {
                ok: true,
                status: 201,
                message: "Workspace creado correctamente",
                data: {
                    workspace_created,
                    owner_membership
                }
            }
        )
    }
)

workspace_router.get(
    '/',
    authMiddleware,
    async (request, response) => {
        const workspaces_obtenidos = await member_repository.getAllWorkspaceByUserId
            (request.user.id)
        return response.status(200).send({
            ok: true,
            message: 'Workspaces obtenidos correctamente',
            status: 200,
            data: {
                workspaces: workspaces_obtenidos
            }
        })
    }
)


workspace_router.get(
    '/:workspace_id',
    authMiddleware,
    workspaceMiddleware([]),
    async (request, response) => {

        return response.status(200).send({
            ok: true,
            message: "Workspace obtenido correctamente",
            status: 200,
            data: {
                workspace_selected: request.workspace
            }
        })
    }
)

workspace_router.delete(
    '/:workspace_id',
    authMiddleware,
    workspaceMiddleware(['owner']),
    async (request, response) => {
        await workspace_repository.deleteById(request.workspace._id)
        await member_repository.deleteAllMembershipsByWorkspaceId(request.workspace._id)
        return response.status(200).send({
            ok: true,
            message: "Workspace eliminado correctamente",
            status: 200,
            data: {
                workspace_deleted: request.workspace
            }
        })
    }
)

workspace_router.put(
    '/:workspace_id',
    authMiddleware,
    workspaceMiddleware(['owner', 'admin']),
    async (request, response) => {
        const { workspace_id } = request.params
        const { name, description } = request.body
        const workspace_updated = await workspace_repository.updateById(workspace_id, { name, description })
        return response.status(200).send({
            ok: true,
            message: "Workspace actualizado correctamente",
            status: 200,
            data: {
                workspace_updated
            }
        })
    }
)

export default workspace_router
