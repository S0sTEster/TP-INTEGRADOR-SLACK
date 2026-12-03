import { useContext } from "react"
import WorkspaceContext from "./WorkspaceContext"

function useWorkspaceContext() {
    const context = useContext(WorkspaceContext)

    if (!context) {
        throw new Error('useWorkspaceContext debe usarse dentro de un WorkspaceProvider')
    }

    return context
}

export default useWorkspaceContext
