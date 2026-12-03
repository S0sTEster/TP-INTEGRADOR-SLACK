import { useState } from "react"
import { WorkspaceProvider } from "../../contexts/WorkspaceContext"
import useWorkspaceContext from "../../contexts/useWorkspaceContext"
import useCurrentUser from "../../hooks/useCurrentUser"
import WorkspaceTopBar from "../../Components/WorkspaceTopBar/WorkspaceTopBar"
import WorkspaceIconRail from "../../Components/WorkspaceIconRail/WorkspaceIconRail"
import WorkspaceSidebar from "../../Components/WorkspaceSidebar/WorkspaceSidebar"
import ChannelChat from "../../Components/ChannelChat/ChannelChat"
import './WorkspaceScreen.css'

const WorkspaceScreen = () => {
    const { workspaceResponse } = useWorkspaceContext()
    const { user_name } = useCurrentUser()

    const [sidebarOpen, setSidebarOpen] = useState(false)

    const workspace_name = workspaceResponse?.data?.workspace_selected?.name || ''

    return (
        <div
            className={`workspace-screen${sidebarOpen ? ' workspace-screen--sidebar-open' : ''}`}
        >
            <WorkspaceTopBar
                workspace_name={workspace_name}
                onToggleSidebar={() => setSidebarOpen(prev => !prev)}
            />
            <div className='workspace-screen__body'>
                <WorkspaceIconRail
                    workspace_name={workspace_name}
                    current_user_name={user_name}
                />
                <WorkspaceSidebar onChannelSelected={() => setSidebarOpen(false)} />
                <main className='workspace-screen__main'>
                    <ChannelChat />
                </main>
            </div>

            <button
                type='button'
                className='workspace-screen__backdrop'
                aria-label='Cerrar barra lateral'
                tabIndex={-1}
                onClick={() => setSidebarOpen(false)}
            />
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