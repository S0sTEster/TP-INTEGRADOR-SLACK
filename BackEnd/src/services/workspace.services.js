import workspace_repository from "../repositories/workspace.repository.js"
import member_repository from "../repositories/member.repository.js"
import ServerError from "../utils/error.util.js"

/**
 * Valida los datos de un workspace (nombre y descripcion).
 *
 * @param {string} name
 * @param {string|undefined} description
 * @throws {ServerError}
 */
function validate_workspace_data(name, description) {
    if (typeof name !== 'string' || !name.trim()) {
        throw new ServerError('El nombre del workspace es obligatorio', 400)
    }

    if (name.trim().length > 30) {
        throw new ServerError('El nombre del workspace no puede superar los 30 caracteres', 400)
    }

    if (description !== undefined && description !== null && typeof description !== 'string') {
        throw new ServerError('La descripcion del workspace debe ser un texto', 400)
    }

    if (description && description.trim().length > 1000) {
        throw new ServerError('La descripcion del workspace no puede superar los 1000 caracteres', 400)
    }
}

/**
 * Crea un workspace y le asigna la membresia 'owner' al usuario que lo creo.
 * Si la membresia no se puede crear, elimina el workspace recien creado
 * para que no quede un workspace huerfano.
 *
 * @param {object} params
 * @param {string} params.user_id Id del usuario (owner)
 * @param {string} params.name
 * @param {string} [params.description]
 * @returns {{ workspace_created: object, owner_membership: object }}
 * @throws {ServerError}
 */
export async function create_workspace({ user_id, name, description }) {
    validate_workspace_data(name, description)

    const workspace_created = await workspace_repository.createWorkspace(
        name.trim(),
        description?.trim()
    )

    let owner_membership
    try {
        owner_membership = await member_repository.create(
            user_id,
            workspace_created._id,
            'owner'
        )
    } catch (error) {
        // Si falla la membresia del owner, no dejamos un workspace huerfano.
        await workspace_repository.deleteById(workspace_created._id)
        throw error
    }

    return {
        workspace_created: workspace_created,
        owner_membership: owner_membership
    }
}

/**
 * Devuelve los workspaces a los que pertenece un usuario, cada uno con el
 * rol del usuario en ese workspace y la lista de sus miembros (nombre y rol).
 * El repositorio devuelve membresias con el workspace populado, aplanamos
 * para que el frontend reciba workspaces + rol + members.
 *
 * @param {string} user_id
 * @returns {Promise<Array<{ name: string, description: string, fecha_creacion: Date, rol: string, members: Array<{ member_id: string, member_name: string, member_rol: string }> }>>}
 */
export async function get_workspaces_by_user(user_id) {
    const memberships = await member_repository.getAllWorkspaceByUserId(user_id)

    const workspaces = memberships
        .filter((membership) => membership.fk_id_espacio_trabajo)
        .map(async (membership) => {
            const workspace = membership.fk_id_espacio_trabajo.toObject()

            const workspace_memberships = await member_repository
                .getAllMembershipsByWorkspaceId(workspace._id)

            // Cada miembro: id de la membresia, nombre del usuario y rol.
            const members = workspace_memberships
                .filter((workspace_membership) => workspace_membership.fk_id_usuario)
                .map((workspace_membership) => ({
                    member_id: workspace_membership._id,
                    member_name: workspace_membership.fk_id_usuario.nombre,
                    member_rol: workspace_membership.rol
                }))

            return {
                ...workspace,
                rol: membership.rol,
                members
            }
        })

    return Promise.all(workspaces)
}

/**
 * Devuelve la lista de miembros de un workspace (id de la membresia,
 * nombre, email y rol del usuario).
 *
 * @param {string} workspace_id
 * @returns {Promise<Array<{ member_id: string, member_name: string, member_email: string, member_rol: string }>>}
 */
export async function get_workspace_members(workspace_id) {
    const workspace_memberships = await member_repository
        .getAllMembershipsByWorkspaceId(workspace_id)

    const members = workspace_memberships
        .filter((workspace_membership) => workspace_membership.fk_id_usuario)
        .map((workspace_membership) => ({
            member_id: workspace_membership._id,
            member_name: workspace_membership.fk_id_usuario.nombre,
            member_email: workspace_membership.fk_id_usuario.email,
            member_rol: workspace_membership.rol
        }))

    return members
}

/**
 * Actualiza un workspace. Valida los nuevos datos si vienen.
 *
 * @param {string} workspace_id
 * @param {object} update_data
 * @param {string} [update_data.name]
 * @param {string} [update_data.description]
 * @returns {Promise<void>}
 * @throws {ServerError}
 */
export async function update_workspace(workspace_id, update_data) {
    const { name, description } = update_data

    if (name !== undefined || description !== undefined) {
        validate_workspace_data(name, description)
    }

    await workspace_repository.updateById(workspace_id, update_data)
}

/**
 * Elimina un workspace junto con todas sus membresias.
 *
 * @param {string} workspace_id
 * @returns {Promise<void>}
 */
export async function delete_workspace(workspace_id) {
    await workspace_repository.deleteById(workspace_id)
    await member_repository.deleteAllMembershipsByWorkspaceId(workspace_id)
}
