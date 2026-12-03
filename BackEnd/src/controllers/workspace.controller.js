import {
    create_workspace,
    get_workspaces_by_user,
    get_workspace_members,
    update_workspace,
    delete_workspace,
    create_workspace_invitation,
    accept_workspace_invitation
} from "../services/workspace.services.js"
import ServerError from "../utils/error.util.js"


export async function createWorkspace(request, response) {
    console.log('[CREATE WORKSPACE]', request.user)

    if (!request.user?.id) {
        throw new ServerError('Token de autenticacion invalido', 401)
    }

    const { workspace_created, owner_membership } = await create_workspace(
        {
            user_id: request.user.id,
            name: request.body?.name,
            description: request.body?.description
        }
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


export async function getAllWorkspaces(request, response) {
    const workspaces = await get_workspaces_by_user(request.user.id)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: 'Workspaces obtenidos correctamente',
            data: {
                workspaces
            }
        }
    )
}


export async function getWorkspaceById(request, response) {
    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: "Workspace obtenido correctamente",
            data: {
                workspace_selected: request.workspace,
                // Rol del usuario que hace la peticion en este workspace.
                user_rol: request.membership?.rol
            }
        }
    )
}


export async function getWorkspaceMembers(request, response) {
    const { workspace_id } = request.params

    const members = await get_workspace_members(workspace_id)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: "Miembros obtenidos correctamente",
            data: {
                members
            }
        }
    )
}


export async function updateWorkspace(request, response) {
    const { workspace_id } = request.params
    const { name, description } = request.body

    // El service valida y recorta los datos, y devuelve el workspace ya actualizado.
    const workspace_updated = await update_workspace(
        workspace_id,
        { name, description }
    )

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: "Workspace actualizado correctamente",
            data: {
                workspace_updated
            }
        }
    )
}


export async function deleteWorkspace(request, response) {
    await delete_workspace(request.workspace._id)

    return response.status(200).send(
        {
            ok: true,
            status: 200,
            message: "Workspace eliminado correctamente",
            data: {
                workspace_deleted: request.workspace
            }
        }
    )
}

export async function createWorkspaceInvitation(request, response) {
    if (!request.user?.id) {
        throw new ServerError('Token de autenticacion invalido', 401)
    }

    // El workspace y la membresia del invitador ya fueron validados
    // por workspaceMiddleware(['owner', 'admin']).
    const invitation_created = await create_workspace_invitation(
        {
            workspace_id: request.workspace._id,
            workspace: request.workspace,
            inviter: request.user,
            guest_email: request.body?.guest_email,
            rol: request.body?.rol
        }
    )

    return response.status(201).send(
        {
            ok: true,
            status: 201,
            message: "Invitacion enviada correctamente",
            data: {
                invitation_created
            }
        }
    )
}

export async function acceptWorkspaceInvitation(request, response) {
    if (!request.user?.id) {
        throw new ServerError('Token de autenticacion invalido', 401)
    }

    const invitation_accepted = await accept_workspace_invitation(
        {
            user_id: request.user.id,
            user_email: request.user.email,
            invite_token: request.body?.invite_token
        }
    )

    return response.status(201).send(
        {
            ok: true,
            status: 201,
            message: "Te uniste al espacio de trabajo correctamente",
            data: {
                invitation_accepted
            }
        }
    )
}
