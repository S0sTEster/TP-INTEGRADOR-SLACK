import { createContext, useCallback, useEffect, useState } from "react"
import { useParams } from "react-router"
import useRequest from "../hooks/useRequest"
import { getWorkspaceById, getWorkspaceMembers } from "../services/workspaceService"
import { getWorkspaceChannels } from "../services/channelService"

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

    const {
        response: channelsResponse,
        error: channelsError,
        loading: channelsLoading,
        sendRequest: sendChannelsRequest
    } = useRequest()

    useEffect(
        () => {
            sendWorkspaceRequest(
                () => getWorkspaceById(workspace_id)
            )
            sendMembersRequest(
                () => getWorkspaceMembers(workspace_id)
            )
            sendChannelsRequest(
                () => getWorkspaceChannels(workspace_id)
            )
        },
        [workspace_id, sendWorkspaceRequest, sendMembersRequest, sendChannelsRequest]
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

    console.log('[WorkspaceContext] Channels:', {
        workspace_id,
        loading: channelsLoading,
        response: channelsResponse,
        error: channelsError
    })

    // Vuelve a pedir los canales del workspace (por ejemplo, despues de crear uno).
    const refreshChannels = useCallback(
        () => {
            sendChannelsRequest(
                () => getWorkspaceChannels(workspace_id)
            )
        },
        [workspace_id, sendChannelsRequest]
    )

    // Vuelve a pedir el workspace (por ejemplo, despues de editarlo),
    // para que sidebar y topbar muestren el nombre/descripcion al dia.
    const refreshWorkspace = useCallback(
        () => {
            sendWorkspaceRequest(
                () => getWorkspaceById(workspace_id)
            )
        },
        [workspace_id, sendWorkspaceRequest]
    )

    // Rol del usuario que esta viendo este workspace (lo manda getWorkspaceById).
    const userRol = workspaceResponse?.data?.user_rol

    // Canal seleccionado en el sidebar. El chat de la derecha depende de esto.
    const [selected_channel_id, setSelectedChannelId] = useState(null)

    const value = {
        workspace_id,
        workspaceResponse,
        workspaceError,
        workspaceLoading,
        membersResponse,
        membersError,
        membersLoading,
        channelsResponse,
        channelsError,
        channelsLoading,
        refreshChannels,
        refreshWorkspace,
        userRol,
        selected_channel_id,
        setSelectedChannelId
    }

    return (
        <WorkspaceContext.Provider value={value}>
            {children}
        </WorkspaceContext.Provider>
    )
}

export { WorkspaceProvider }
export default WorkspaceContext
