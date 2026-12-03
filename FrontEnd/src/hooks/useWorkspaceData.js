import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router'
import useRequest from './useRequest'
import { getWorkspaceById, getWorkspaceMembers } from '../services/workspaceService'
import { getWorkspaceChannels } from '../services/channelService'

function useWorkspaceData() {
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

    const refreshChannels = useCallback(
        () => {
            sendChannelsRequest(
                () => getWorkspaceChannels(workspace_id)
            )
        },
        [workspace_id, sendChannelsRequest]
    )

    const refreshWorkspace = useCallback(
        () => {
            sendWorkspaceRequest(
                () => getWorkspaceById(workspace_id)
            )
        },
        [workspace_id, sendWorkspaceRequest]
    )

    const userRol = workspaceResponse?.data?.user_rol

    const [selected_channel_id, setSelectedChannelId] = useState(null)

    return {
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
}

export default useWorkspaceData