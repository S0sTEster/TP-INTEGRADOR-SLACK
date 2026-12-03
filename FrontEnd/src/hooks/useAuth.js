import { getAuthToken } from '../services/session.service'

function useAuth() {
    return {
        is_authenticated: Boolean(getAuthToken())
    }
}

export default useAuth