export function canManageWorkspace(user_rol) {
    return user_rol === 'owner' || user_rol === 'admin'
}


export function canDeleteWorkspace(user_rol) {
    return user_rol === 'owner'
}


export function canInviteAdmins(user_rol) {
    return user_rol === 'owner'
}