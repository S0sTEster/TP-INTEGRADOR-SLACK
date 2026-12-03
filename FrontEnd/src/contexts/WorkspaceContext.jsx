import { createContext } from "react"
import useWorkspaceData from "../hooks/useWorkspaceData"

const WorkspaceContext = createContext(null)

const WorkspaceProvider = ({ children }) => {
    const value = useWorkspaceData()

    return (
        <WorkspaceContext.Provider value={value}>
            {children}
        </WorkspaceContext.Provider>
    )
}

export { WorkspaceProvider }
export default WorkspaceContext