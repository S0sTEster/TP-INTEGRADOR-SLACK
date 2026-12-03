import { useEffect, useState } from 'react'
import useForm from './useForm'
import useRequest from './useRequest'
import useWorkspaceContext from '../contexts/useWorkspaceContext'
import { createWorkspaceInvitation } from '../services/workspaceService'
import { validateRequiredEmail } from '../utils/validators'
import { canInviteAdmins } from '../utils/permissions.utils'

const INITIAL_STATE = { guest_email: '', rol: 'user' }
const EMPTY_EMAIL_MESSAGE = 'Escribí el correo de la persona a invitar.'
const CLOSE_DELAY_MS = 2500

function useInviteMember(onClose) {
    const { workspace_id, userRol } = useWorkspaceContext()

    const { formState, handleChangeInput } = useForm(INITIAL_STATE)
    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')

    function handleInputChange(event) {
        handleChangeInput(event)
        if (validationError) setValidationError('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validation_error = validateRequiredEmail(formState.guest_email, EMPTY_EMAIL_MESSAGE)

        if (validation_error) {
            setValidationError(validation_error)
            return
        }

        setValidationError('')
        sendRequest(
            () => createWorkspaceInvitation(workspace_id, formState.guest_email, formState.rol)
        )
    }

    useEffect(
        () => {
            if (response && response.data) {
                const close_timeout = setTimeout(onClose, CLOSE_DELAY_MS)
                return () => clearTimeout(close_timeout)
            }
        },
        [response, onClose]
    )

    const invitation_sent = Boolean(response && response.data)
    const invited_email = response?.data?.invitation_created?.guest_email

    return {
        formState,
        handleInputChange,
        handleSubmit,
        loading,
        error,
        validationError,
        invitation_sent,
        invited_email,
        can_invite_admins: canInviteAdmins(userRol)
    }
}

export default useInviteMember