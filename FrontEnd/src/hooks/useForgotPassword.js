import { useState } from 'react'
import useRequest from './useRequest'
import { forgotPassword } from '../services/authService'
import { validateRequiredEmail } from '../utils/validators'

const EMPTY_EMAIL_MESSAGE = 'Ingresá tu correo electrónico para restablecer tu contraseña.'

function useForgotPassword() {
    const [email, setEmail] = useState('')
    const [validationError, setValidationError] = useState('')
    const { loading, response, error, sendRequest } = useRequest()

    function handleChange(event) {
        setEmail(event.target.value)
        if (validationError) setValidationError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validation_error = validateRequiredEmail(email, EMPTY_EMAIL_MESSAGE)

        if (validation_error) {
            setValidationError(validation_error)
            return
        }

        setValidationError('')
        sendRequest(() => forgotPassword(email.trim()))
    }

    return {
        email,
        handleChange,
        handleSubmit,
        loading,
        response,
        error,
        validationError
    }
}

export default useForgotPassword