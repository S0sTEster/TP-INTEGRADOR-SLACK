import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import useRequest from './useRequest'
import { acceptWorkspaceInvitation } from '../services/workspaceService'
import {
    getAuthToken,
    setPendingInviteToken,
    consumePendingInviteToken,
    setRedirectAfterLogin
} from '../services/session.service'

const REDIRECT_DELAY_MS = 2500

function useJoinWorkspace() {
    const [searchParams] = useSearchParams()
    const inviteToken = searchParams.get('invite_token')
    const { loading, response, error, sendRequest } = useRequest()
    const navigate = useNavigate()
    const requestSent = useRef(false)

    const isLoggedIn = Boolean(getAuthToken())

    useEffect(
        () => {
            if (!inviteToken || isLoggedIn) {
                return
            }

            setPendingInviteToken(inviteToken)
            setRedirectAfterLogin(window.location.pathname + window.location.search)
            navigate('/login', { replace: true })
        },
        [inviteToken, isLoggedIn, navigate]
    )

    useEffect(
        () => {
            if (requestSent.current) {
                return
            }

            if (inviteToken && isLoggedIn) {
                requestSent.current = true
                consumePendingInviteToken()
                sendRequest(() => acceptWorkspaceInvitation(inviteToken))
                return
            }

            if (!inviteToken && isLoggedIn) {
                const pending_token = consumePendingInviteToken()

                if (pending_token) {
                    requestSent.current = true
                    sendRequest(() => acceptWorkspaceInvitation(pending_token))
                }
            }
        },
        [inviteToken, isLoggedIn, sendRequest]
    )

    useEffect(
        () => {
            if (!response) {
                return
            }

            const workspace_id = response.data?.invitation_accepted?.workspace_id
            const redirect_path = workspace_id
                ? `/workspace/${workspace_id}`
                : '/home'

            const redirectTimeout = setTimeout(
                () => navigate(redirect_path, { replace: true }),
                REDIRECT_DELAY_MS
            )

            return () => clearTimeout(redirectTimeout)
        },
        [response, navigate]
    )

    const workspace_name = response?.data?.invitation_accepted?.workspace_name

    return {
        inviteToken,
        workspace_name,
        loading,
        response,
        error
    }
}

export default useJoinWorkspace