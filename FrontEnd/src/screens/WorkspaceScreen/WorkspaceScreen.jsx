import { WorkspaceProvider } from "../../contexts/WorkspaceContext"
import useWorkspaceContext from "../../contexts/useWorkspaceContext"
import WorkspaceTopBar from "../../Components/WorkspaceTopBar/WorkspaceTopBar"
import WorkspaceIconRail from "../../Components/WorkspaceIconRail/WorkspaceIconRail"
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
            <WorkspaceTopBar />
            <div className='workspace-screen__body'>
                <WorkspaceIconRail />
                <WorkspaceSidebar />
                <main className='workspace-screen__main'>
                    <ChannelChat />
                </main>
            </div>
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
