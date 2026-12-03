import { apiRequest } from './httpClient'


export async function getAllWorkspaces() {
    return apiRequest(
        '/api/workspaces',
        { authenticated: true }
    )
}


export async function getWorkspaceById(workspace_id) {
    return apiRequest(
        '/api/workspaces/' + workspace_id,
        { authenticated: true }
    )
}


export async function getWorkspaceMembers(workspace_id) {
    return apiRequest(
        '/api/workspaces/' + workspace_id + '/members',
        { authenticated: true }
    )
}


export async function createWorkspace(name, description) {
    return apiRequest(
        '/api/workspaces',
        {
            method: 'POST',
            body: { name, description },
            authenticated: true
        }
    )
}


export async function updateWorkspace(workspace_id, name, description) {
    return apiRequest(
        '/api/workspaces/' + workspace_id,
        {
            method: 'PUT',
            body: { name, description },
            authenticated: true
        }
    )
}


export async function deleteWorkspace(workspace_id) {
    return apiRequest(
        '/api/workspaces/' + workspace_id,
        {
            method: 'DELETE',
            authenticated: true
        }
    )
}


export async function createWorkspaceInvitation(workspace_id, guest_email, rol) {
    return apiRequest(
        '/api/workspaces/' + workspace_id + '/invitations',
        {
            method: 'POST',
            body: { guest_email, rol },
            authenticated: true
        }
    )
}


export async function acceptWorkspaceInvitation(invite_token) {
    return apiRequest(
        '/api/workspaces/invitations/accept',
        {
            method: 'POST',
            body: { invite_token },
            authenticated: true
        }
    )
}