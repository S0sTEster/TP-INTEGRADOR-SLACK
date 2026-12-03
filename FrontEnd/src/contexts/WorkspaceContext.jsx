import { createContext, useEffect } from "react"
import { useParams } from "react-router"
import useRequest from "../hooks/useRequest"
import { getWorkspaceById, getWorkspaceMembers } from "../services/workspaceService"

const WorkspaceContext = createContext(null)

const WorkspaceProvider = ({ children }) => {
    const { workspace_id } = useParams()

    const {
        response: workspaceResponse,
        error: workspaceError,
        loading: workspaceLoading,
        sendRequest: sendWorkspaceRequest
    } = useRequest()

    const {
        response: membersResponse,
        error: membersError,
        loading: membersLoading,
        sendRequest: sendMembersRequest
    } = useRequest()

    useEffect(
        () => {
            sendWorkspaceRequest(
                () => getWorkspaceById(workspace_id)
            )
            sendMembersRequest(
                () => getWorkspaceMembers(workspace_id)
            )
        },
        [workspace_id, sendWorkspaceRequest, sendMembersRequest]
    )

    console.log('[WorkspaceContext] Workspace:', {
        workspace_id,
        loading: workspaceLoading,
        response: workspaceResponse,
        error: workspaceError
    })

    console.log('[WorkspaceContext] Members:', {
        workspace_id,
        loading: membersLoading,
        response: membersResponse,
        error: membersError
    })

    const value = {
        workspace_id,
        workspaceResponse,
        workspaceError,
        workspaceLoading,
        membersResponse,
        membersError,
        membersLoading
    }

    return (
        <WorkspaceContext.Provider value={value}>
            {children}
        </WorkspaceContext.Provider>
    )
}

export { WorkspaceProvider }
export default WorkspaceContext
