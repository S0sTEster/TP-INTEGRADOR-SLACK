import { authorize_workspace_access } from "../services/workspace.services.js"

function workspaceMiddleware(valid_roles) {

    return async function
        (request, response, next) {

        const { workspace_id } = request.params

        const { workspace, membership } = await authorize_workspace_access({
            workspace_id,
            user_id: request.user.id,
            valid_roles
        })

        request.workspace = workspace
        request.membership = membership
        next()
    }

}

export default workspaceMiddleware
