import Workspace from "../models/workspace.model.js"

class WorkspaceRepository {
    async createWorkspace(name, description) {
        const workspace_created = await Workspace.create({ name: name, description: description })
        return workspace_created
    }

    async getById(workspace_id) {
        return await Workspace.findById(workspace_id)
    }

    async deleteById (workspace_id){
        await Workspace.findByIdAndDelete(workspace_id)
    }

    // Con { new: true } devuelve el documento ya actualizado (y no el previo),
    // para que el controller pueda responder con los datos frescos.
    async updateById(workspace_id, update_data){
        const workspace_updated = await Workspace.findByIdAndUpdate(
            workspace_id,
            update_data,
            { new: true }
        )
        return workspace_updated
    }
}
const workspace_repository = new WorkspaceRepository()
export default workspace_repository