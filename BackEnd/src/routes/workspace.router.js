import express from 'express'
import workspace_repository from '../repositories/workspace.repository.js'
import member_repository from '../repositories/member.repository.js'
import authMiddleware from '../middlewares/auth.middleware.js'
import workspaceMiddleware from '../middlewares/workspace.middleware.js'
import ServerError from '../utils/error.util.js'

const workspace_router = express.Router()

workspace_router.post(
    '/',
    authMiddleware,
    async (request, response) => {
        console.log('[CREATE WORKSPACE]', request.user)
        const { name, description } = request.body || {}

        if (!request.user?.id) {
            throw new ServerError('Token de autenticacion invalido', 401)
        }

        if (typeof name !== 'string' || !name.trim()) {
            throw new ServerError('El nombre del workspace es obligatorio', 400)
        }

        if (name.trim().length > 30) {
            throw new ServerError('El nombre del workspace no puede superar los 30 caracteres', 400)
        }

        if (description !== undefined && description !== null && typeof description !== 'string') {
            throw new ServerError('La descripcion del workspace debe ser un texto', 400)
        }

        if (description && description.trim().length > 200) {
            throw new ServerError('La descripcion del workspace no puede superar los 200 caracteres', 400)
        }

        const workspace_created = await workspace_repository.createWorkspace(
            name.trim(),
            description?.trim()
        )

        let owner_membership
        try {
            owner_membership = await member_repository.create(
                request.user.id,
                workspace_created._id,
                'owner'
            )
        } catch (error) {
            // Si falla la membresia del owner, no dejamos un workspace huerfano.
            await workspace_repository.deleteById(workspace_created._id)
            throw error
        }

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
        const memberships = await member_repository.getAllWorkspaceByUserId
            (request.user.id)

        // El repositorio devuelve membresias con el workspace populado.
        // Aplanamos para que el frontend reciba workspaces + el rol del usuario.
        const workspaces = memberships
            .filter((membership) => membership.fk_id_espacio_trabajo)
            .map((membership) => ({
                ...membership.fk_id_espacio_trabajo.toObject(),
                rol: membership.rol
            }))

        return response.status(200).send({
            ok: true,
            message: 'Workspaces obtenidos correctamente',
            status: 200,
            data: {
                workspaces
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
