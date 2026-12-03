import { useEffect, useState } from 'react'
import useForm from './useForm'
import useRequest from './useRequest'
import useWorkspaceContext from '../contexts/useWorkspaceContext'
import { createChannel } from '../services/channelService'
import { validateRequiredName } from '../utils/validators'

const INITIAL_STATE = { name: '', description: '' }
const EMPTY_NAME_MESSAGE = 'Escribe un nombre para el canal.'

function useCreateChannel(onClose) {
    const { workspace_id, refreshChannels } = useWorkspaceContext()

    const { formState, handleChangeInput } = useForm(INITIAL_STATE)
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
        sendRequest(() => createChannel(workspace_id, formState.name, formState.description))
    }

    useEffect(
        () => {
            if (response && response.data) {
                refreshChannels()
                onClose()
            }
        },
        [response, refreshChannels, onClose]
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

export default useCreateChannel