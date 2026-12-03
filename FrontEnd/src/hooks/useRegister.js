import { useState } from 'react'
import useForm from './useForm'
import useRequest from './useRequest'
import { register } from '../services/authService'
import { validateRegisterForm } from '../utils/validators'

const INITIAL_STATE = { name: '', email: '', password: '' }

function useRegister() {
    const { formState, handleChangeInput } = useForm(INITIAL_STATE)
    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')

    function handleInputChange(event) {
        handleChangeInput(event)
        if (validationError) setValidationError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validation_error = validateRegisterForm(formState)

        if (validation_error) {
            setValidationError(validation_error)
            return
        }

        setValidationError('')
        sendRequest(
            () => register(formState.name, formState.email, formState.password)
        )
    }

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

export default useRegister