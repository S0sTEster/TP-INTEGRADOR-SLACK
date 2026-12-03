import { get_users, get_user_by_id } from "../services/user.services.js"


export async function getUsers(request, response) {
    const user_list = await get_users()
    response.status(200).send({
        message: "Get users list",
        ok: true,
        status: 200,
        data: {
            users: user_list
        }
    })
}

export async function getUserById(request, response) {
    const user_id = request.params.user_id
    const user = await get_user_by_id(user_id)

    return response.status(200).send(
        {
            message: "Get user details successfully",
            status: 200,
            ok: true,
            data: {
                user: user
            }
        }
    )
}
