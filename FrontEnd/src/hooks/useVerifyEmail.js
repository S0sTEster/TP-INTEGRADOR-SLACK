import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import useRequest from './useRequest'
import { verifyEmail } from '../services/authService'

const REDIRECT_DELAY_MS = 2500

function useVerifyEmail() {
    const [searchParams] = useSearchParams()
    const verificationToken = searchParams.get('verification_token')
    const { loading, response, error, sendRequest } = useRequest()
    const navigate = useNavigate()
    const requestSent = useRef(false)

    useEffect(
        () => {
            if (!verificationToken || requestSent.current) {
                return
            }

            requestSent.current = true
            sendRequest(() => verifyEmail(verificationToken))
        },
        [verificationToken, sendRequest]
    )

    useEffect(
        () => {
            if (!response) {
                return
            }

            const redirectTimeout = setTimeout(
                () => navigate('/login', { replace: true }),
                REDIRECT_DELAY_MS
            )

            return () => clearTimeout(redirectTimeout)
        },
        [response, navigate]
    )

    const hasToken = Boolean(verificationToken)
    const isVerifying = hasToken && (loading || (!response && !error))

    return {
        hasToken,
        isVerifying,
        response,
        error
    }
}

export default useVerifyEmail