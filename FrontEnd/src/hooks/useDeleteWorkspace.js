import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import useRequest from './useRequest'
import useWorkspaceContext from '../contexts/useWorkspaceContext'
import { deleteWorkspace } from '../services/workspaceService'

function useDeleteWorkspace() {
    const { workspace_id, workspaceResponse } = useWorkspaceContext()
    const navigate = useNavigate()

    const workspace = workspaceResponse?.data?.workspace_selected
    const workspace_name = workspace?.name || 'este espacio de trabajo'

    const { loading, response, error, sendRequest } = useRequest()

    function handleConfirm() {
        sendRequest(() => deleteWorkspace(workspace_id))
    }

    useEffect(
        () => {
            if (response && response.data) {
                navigate('/home')
            }
        },
        [response, navigate]
    )

    return {
        workspace_name,
        loading,
        error,
        handleConfirm
    }
}

export default useDeleteWorkspace