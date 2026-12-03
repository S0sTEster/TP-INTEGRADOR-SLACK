import { useEffect, useState } from 'react'
import useForm from './useForm'
import useRequest from './useRequest'
import useWorkspaceContext from '../contexts/useWorkspaceContext'
import { updateWorkspace } from '../services/workspaceService'
import { validateRequiredName } from '../utils/validators'

const EMPTY_NAME_MESSAGE = 'Escribe un nombre para el workspace.'

function useEditWorkspace(onClose) {
    const { workspace_id, workspaceResponse, refreshWorkspace } = useWorkspaceContext()

    const workspace = workspaceResponse?.data?.workspace_selected
    const initial_state = {
        name: workspace?.name || '',
        description: workspace?.description || ''
    }

    const { formState, handleChangeInput } = useForm(initial_state)
    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')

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
        sendRequest(() => updateWorkspace(workspace_id, formState.name, formState.description))
    }

    useEffect(
        () => {
            if (response && response.data) {
                refreshWorkspace()
                onClose()
            }
        },
        [response, refreshWorkspace, onClose]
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

export default useEditWorkspace