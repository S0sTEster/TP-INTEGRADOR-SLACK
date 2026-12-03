import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import useForm from './useForm'
import useRequest from './useRequest'
import { createWorkspace } from '../services/workspaceService'
import { validateRequiredName } from '../utils/validators'

const INITIAL_STATE = { name: '', description: '' }
const EMPTY_NAME_MESSAGE = 'Escribe un nombre para tu espacio de trabajo.'

function useCreateWorkspace() {
    const { formState, handleChangeInput } = useForm(INITIAL_STATE)
    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')
    const navigate = useNavigate()

    function handleInputChange(event) {
        handleChangeInput(event)
        if (validationError) setValidationError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validation_error = validateRequiredName(formState.name, EMPTY_NAME_MESSAGE)

        if (validation_error) {
            setValidationError(validation_error)
            return
        }

        setValidationError('')
        sendRequest(() => createWorkspace(formState.name, formState.description))
    }

    useEffect(
        () => {
            if (response && response.data) {
                navigate('/')
            }
        },
        [response, navigate]
    )

    return {
        formState,
        handleInputChange,
        handleSubmit,
        loading,
        error,
        validationError
    }
}

export default useCreateWorkspace