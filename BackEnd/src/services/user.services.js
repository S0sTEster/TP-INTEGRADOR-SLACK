import user_repository from "../repositories/user.repository.js"
import ServerError from "../utils/error.util.js"

export async function get_users() {
    return await user_repository.get()
}

export async function get_user_by_id(user_id) {
    const user = await user_repository.getById(user_id)

    if (!user) {
        throw new ServerError("User not found", 404)
    }

    return user
}
