import { getAuthToken } from '../services/session.service'
import { get_user_name_from_token } from '../utils/jwt.utils'

function useCurrentUser() {
    return {
        user_name: get_user_name_from_token(getAuthToken())
    }
}

export default useCurrentUser