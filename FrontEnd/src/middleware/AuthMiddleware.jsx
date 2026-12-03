import { Navigate, Outlet } from "react-router"

export default function authMiddleware() {
    const auth_token = localStorage.getItem('auth_token')

    if (auth_token) {
        return <Outlet />
    }
    else {
        return <Navigate to={'/welcome'} />
    }

}