import Member from "../models/member.model.js"

class MemberRepository {
    async create(userId, workspaceId, role) {
        return await Member.create({
            fk_id_usuario: userId,
            fk_id_espacio_trabajo: workspaceId,
            rol: role
        })
    }

    async deleteById(memberId) {
        const result = await Member.findByIdAndDelete(memberId)
        console.log(result)
    }

    async updateRoleById(memberId, role) {
        const result = await Member.findByIdAndUpdate(memberId, { rol: role })
        console.log(result)
    }

    async getAllWorkspaceByUserId (user_id){
        const result = await Member
        .find({fk_id_usuario: user_id})
        .select('role fecha_creacion fk_id_espacio_trabajo')
        .populate(
            'fk_id_espacio_trabajo',
            'name description fecha_creacion'
        )

        return result
    }

    async getAllMembershipsByWorkspaceId(workspace_id){
        const result = await Member
        .find({fk_id_espacio_trabajo: workspace_id})
        .populate('fk_id_usuario', 'nombre email')
        return result
    }

    async getMembershipByUserAndWorkspace (user_id, workspace_id){
        return await Member.findOne({fk_id_usuario:user_id, fk_id_espacio_trabajo: workspace_id })
    }


    async deleteAllMembershipsByWorkspaceId(workspace_id){
        await Member.deleteMany({fk_id_espacio_trabajo: workspace_id})
    }
}
const member_repository = new MemberRepository()
export default member_repository
