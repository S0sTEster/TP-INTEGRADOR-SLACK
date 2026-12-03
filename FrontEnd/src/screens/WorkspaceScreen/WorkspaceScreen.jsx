import { WorkspaceProvider } from "../../contexts/WorkspaceContext"
import useWorkspaceContext from "../../contexts/useWorkspaceContext"

const WorkspaceScreen = () => {
    const {
        workspace_id,
        workspaceLoading,
        membersLoading
    } = useWorkspaceContext()

    console.log('[WorkspaceScreen] Workspace:', {
        workspace_id,
        loading: workspaceLoading
    })

    console.log('[WorkspaceScreen] Members:', {
        workspace_id,
        loading: membersLoading
    })

    return (
        <div>
            {/* Pantalla vacia por ahora */}
        </div>
    )
}

const WorkspaceScreenWithProvider = () => {
    return (
        <WorkspaceProvider>
            <WorkspaceScreen/>
        </WorkspaceProvider>
    )
}

export default WorkspaceScreenWithProvider
