import ENVIRONMENT from "../config/environment.config.js"
import mailer_transporter from "../config/mailer.config.js"
import workspace_repository from "../repositories/workspace.repository.js"
import member_repository from "../repositories/member.repository.js"
import channel_repository from "../repositories/channel.repository.js"
import channel_message_repository from "../repositories/channelMessage.repository.js"
import user_repository from "../repositories/user.repository.js"
import ServerError from "../utils/error.util.js"
import { build_workspace_invitation_email } from "../utils/email-templates/workspace-invitation-email.template.js"
import jwt from "jsonwebtoken"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Roles que se pueden asignar al invitar (nunca se invita como owner).
const INVITABLE_ROLES = ['user', 'admin']

// Validez del token de invitacion.
const INVITATION_TOKEN_EXPIRES_IN = '7d'
const INVITATION_EXPIRATION_DAYS = 7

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
 * Actualiza un workspace (nombre y/o descripcion) y devuelve el documento
 * ya actualizado. Valida y recorta los datos antes de guardar.
 *
 * @param {string} workspace_id
 * @param {object} update_data
 * @param {string} update_data.name
 * @param {string} [update_data.description]
 * @returns {Promise<object>} Workspace actualizado
 * @throws {ServerError}
 */
export async function update_workspace(workspace_id, update_data) {
    const { name, description } = update_data

    validate_workspace_data(name, description)

    const trimmed_update = { name: name.trim() }

    if (description !== undefined && description !== null) {
        trimmed_update.description = description.trim()
    }

    const workspace_updated = await workspace_repository.updateById(
        workspace_id,
        trimmed_update
    )

    return workspace_updated
}

/**
 * Elimina un workspace y todo su contenido: los mensajes de sus canales,
 * los canales y las membresias de sus miembros.
 *
 * @param {string} workspace_id
 * @returns {Promise<void>}
 */
export async function delete_workspace(workspace_id) {
    // Primero juntamos los canales: necesitamos sus ids para borrar
    // los mensajes que cuelgan de ellos.
    const workspace_channels = await channel_repository
        .getAllChannelsByWorkpaceId(workspace_id)
    const channel_ids = workspace_channels.map((channel) => channel._id)

    if (channel_ids.length > 0) {
        await channel_message_repository.deleteAllByChannelIds(channel_ids)
    }

    await channel_repository.deleteAllByWorkspaceId(workspace_id)
    await member_repository.deleteAllMembershipsByWorkspaceId(workspace_id)
    await workspace_repository.deleteById(workspace_id)
}

/**
 * Genera el token JWT de invitacion a un workspace (valido por 7 dias).
 * Igual que el resto de los tokens del sistema, lleva un `purpose` para
 * que no se pueda reusar un token de invitacion para otra accion.
 *
 * @param {string} guest_email Email de la persona invitada
 * @param {string} workspace_id Workspace al que se la invita
 * @param {string} rol Rol que va a tener al unirse
 * @returns {string}
 */
function generate_invitation_token(guest_email, workspace_id, rol) {
    return jwt.sign(
        {
            email: guest_email,
            workspace_id: workspace_id,
            rol: rol,
            purpose: 'workspace_invite'
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        {
            expiresIn: INVITATION_TOKEN_EXPIRES_IN
        }
    )
}

/**
 * Invita a una persona (por email) a unirse a un workspace: genera el
 * token de invitacion y le envia un mail con el enlace para unirse.
 * Si la persona ya es miembro, la invitacion se rechaza. Si todavia no
 * tiene cuenta, igual se la invita: el mail le pide registrarse y el
 * token queda esperando dentro de su validez.
 *
 * @param {object} params
 * @param {string} params.workspace_id
 * @param {object} params.workspace Workspace al que se invita (debe venir con name)
 * @param {object} params.inviter Usuario que invita (debe venir con name, como authMiddleware)
 * @param {string} params.guest_email Email de la persona invitada
 * @param {string} [params.rol='user'] Rol que va a tener al unirse
 * @returns {{ guest_email: string, rol: string, expiration_days: number }}
 * @throws {ServerError}
 */
export async function create_workspace_invitation({ workspace_id, workspace, inviter, guest_email, rol }) {
    if (!guest_email || !EMAIL_REGEX.test(guest_email)) {
        throw new ServerError('El email de la persona a invitar es invalido', 400)
    }

    const assigned_rol = rol || 'user'

    if (!INVITABLE_ROLES.includes(assigned_rol)) {
        throw new ServerError('El rol de la invitacion es invalido', 400)
    }

    const guest_user = await user_repository.getByEmail(guest_email)

    if (guest_user) {
        const guest_membership = await member_repository.getMembershipByUserAndWorkspace(
            guest_user._id,
            workspace_id
        )

        if (guest_membership) {
            throw new ServerError('Ese usuario ya es miembro del espacio de trabajo', 400)
        }
    }

    const invitation_token = generate_invitation_token(guest_email, workspace_id, assigned_rol)

    const invitation_url = `${ENVIRONMENT.URL_FRONTEND}/join-workspace?invite_token=${invitation_token}`

    const { subject, text, html } = build_workspace_invitation_email(
        {
            guest_email: guest_email,
            inviter_name: inviter.name,
            workspace_name: workspace.name,
            invite_url: invitation_url
        }
    )

    try {
        await mailer_transporter.sendMail(
            {
                to: guest_email,
                from: ENVIRONMENT.GMAIL_USER,
                subject: subject,
                text: text,
                html: html
            }
        )
    } catch (email_error) {
        console.log('[WORKSPACE INVITATION][EMAIL ERROR]', email_error)
        throw new ServerError(
            'No se pudo enviar el correo de invitacion. Por favor intenta nuevamente.',
            503
        )
    }

    return {
        guest_email: guest_email,
        rol: assigned_rol,
        expiration_days: INVITATION_EXPIRATION_DAYS
    }
}

/**
 * Acepta una invitacion a un workspace a partir del token recibido por
 * mail. Valida el token, verifica que el email del token coincida con
 * el de la cuenta logueada (asi un tercero con el link no puede entrar
 * con otra cuenta) y crea la membresia con el rol asignado.
 *
 * @param {object} params
 * @param {string} params.user_id Id del usuario logueado
 * @param {string} params.user_email Email del usuario logueado
 * @param {string} params.invite_token Token recibido por querystring
 * @returns {{ workspace_id: string, workspace_name: string, rol: string, membership: object }}
 * @throws {ServerError}
 */
export async function accept_workspace_invitation({ user_id, user_email, invite_token }) {
    if (!invite_token) {
        throw new ServerError('Token de invitacion requerido', 400)
    }

    let decoded_token

    try {
        decoded_token = jwt.verify(
            invite_token,
            ENVIRONMENT.JWT_SECRET_KEY
        )
    } catch (token_error) {
        throw new ServerError('El enlace de invitacion es invalido o expiro', 400)
    }

    if (decoded_token.purpose !== 'workspace_invite') {
        throw new ServerError('El enlace de invitacion es invalido', 400)
    }

    if (decoded_token.email !== user_email) {
        throw new ServerError(
            'La invitacion fue enviada a otro correo. Inicia sesion con la cuenta correspondiente.',
            403
        )
    }

    const workspace_found = await workspace_repository.getById(decoded_token.workspace_id)

    if (!workspace_found) {
        throw new ServerError('El espacio de trabajo ya no existe', 404)
    }

    const existing_membership = await member_repository.getMembershipByUserAndWorkspace(
        user_id,
        decoded_token.workspace_id
    )

    if (existing_membership) {
        throw new ServerError('Ya eres miembro de este espacio de trabajo', 400)
    }

    const membership_created = await member_repository.create(
        user_id,
        decoded_token.workspace_id,
        decoded_token.rol
    )

    return {
        workspace_id: decoded_token.workspace_id,
        workspace_name: workspace_found.name,
        rol: decoded_token.rol,
        membership: membership_created
    }
}
