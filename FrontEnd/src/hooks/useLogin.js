import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import useForm from './useForm'
import useRequest from './useRequest'
import { login } from '../services/authService'
import { setAuthToken, consumeRedirectAfterLogin } from '../services/session.service'
import { validateLoginForm } from '../utils/validators'

const INITIAL_STATE = { email: '', password: '' }

function useLogin() {
    const { formState, handleChangeInput } = useForm(INITIAL_STATE)
    const { loading, response, error, sendRequest } = useRequest()
    const navigate = useNavigate()
    const [validationError, setValidationError] = useState('')

    function handleInputChange(event) {
        handleChangeInput(event)
        if (validationError) setValidationError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validation_error = validateLoginForm(formState)

        if (validation_error) {
            setValidationError(validation_error)
            return
        }

        setValidationError('')
        sendRequest(
            () => login(formState.email, formState.password)
        )
    }

    useEffect(
        () => {
            if (response && response.data) {
                setAuthToken(response.data.auth_token)

                const redirect_after_login = consumeRedirectAfterLogin()

                navigate(redirect_after_login || '/')
            }
        },
        [response, navigate]
    )

    return {
        formState,
        handleInputChange,
        handleSubmit,
        loading,
        response,
        error,
        validationError
    }
}

export default useLogin