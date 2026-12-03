import { Navigate, Outlet } from "react-router"
import useAuth from "../hooks/useAuth"

export default function AuthMiddleware() {
    const { is_authenticated } = useAuth()

    if (is_authenticated) {
        return <Outlet />
    }
    else {
        return <Navigate to={'/welcome'} />
    }

}