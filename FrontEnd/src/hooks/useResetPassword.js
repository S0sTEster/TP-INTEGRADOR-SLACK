import { useState } from 'react'
import { useSearchParams } from 'react-router'
import useRequest from './useRequest'
import { resetPassword } from '../services/authService'
import { validateResetPasswordForm } from '../utils/validators'

function useResetPassword() {
    const [searchParams] = useSearchParams()
    const reset_token = searchParams.get('reset_token')

    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [validationError, setValidationError] = useState('')
    const { loading, response, error, sendRequest } = useRequest()

    function handlePasswordChange(event) {
        setPassword(event.target.value)
        if (validationError) setValidationError('')
    }

    function handleConfirmPasswordChange(event) {
        setConfirmPassword(event.target.value)
        if (validationError) setValidationError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validation_error = validateResetPasswordForm({ password, confirmPassword })

        if (validation_error) {
            setValidationError(validation_error)
            return
        }

        setValidationError('')
        sendRequest(() => resetPassword(reset_token, password))
    }

    return {
        reset_token,
        password,
        confirmPassword,
        handlePasswordChange,
        handleConfirmPasswordChange,
        handleSubmit,
        loading,
        response,
        error,
        validationError
    }
}

export default useResetPassword