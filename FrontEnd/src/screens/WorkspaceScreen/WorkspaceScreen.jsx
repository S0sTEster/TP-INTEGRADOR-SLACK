import { WorkspaceProvider } from "../../contexts/WorkspaceContext"
import useWorkspaceContext from "../../contexts/useWorkspaceContext"
import WorkspaceSidebar from "../../Components/WorkspaceSidebar/WorkspaceSidebar"
import ChannelChat from "../../Components/ChannelChat/ChannelChat"
import './WorkspaceScreen.css'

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
        <div className='workspace-screen'>
            <WorkspaceSidebar />
            <main className='workspace-screen__main'>
                <ChannelChat />
            </main>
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
