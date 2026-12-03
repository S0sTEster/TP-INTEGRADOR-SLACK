import { useEffect, useState } from 'react'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import { createWorkspaceInvitation } from '../../services/workspaceService'
import './InviteMemberModal.css'

// Los unicos roles que el backend acepta al invitar (nunca 'owner').
const INVITABLE_ROLES = [
    { value: 'user', label: 'Miembro' },
    { value: 'admin', label: 'Administrador' }
]

function InviteMemberModal({ onClose }) {
    const { workspace_id } = useWorkspaceContext()

    const initial_state = { guest_email: '', rol: 'user' }
    const { formState, handleChangeInput } = useForm(initial_state)
    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')

    function handleInputChange(event) {
        handleChangeInput(event)
        if (validationError) setValidationError('')
    }

    function handleClose() {
        // Mientras se envia la invitacion no dejamos cerrar el modal.
        if (loading) return
        onClose()
    }

    function handleSubmit(event) {
        event.preventDefault()
        if (!formState.guest_email.trim()) {
            setValidationError('Escribí el correo de la persona a invitar.')
            return
        }
        setValidationError('')
        sendRequest(
            () => createWorkspaceInvitation(workspace_id, formState.guest_email, formState.rol)
        )
    }

    // Cuando la invitacion se envia, mostramos el estado y el modal
    // se cierra solo: no hay nada que refrescar porque todavia no entro.
    useEffect(
        () => {
            if (response && response.data) {
                const close_timeout = setTimeout(onClose, 2500)
                return () => clearTimeout(close_timeout)
            }
        },
        [response, onClose]
    )

    const invitation_sent = Boolean(response && response.data)

    return (
        <div
            className='invite-member-modal__overlay'
            role='presentation'
            onClick={handleClose}
        >
            <section
                className='invite-member-modal'
                role='dialog'
                aria-modal='true'
                aria-labelledby='invite-member-title'
                onClick={(event) => event.stopPropagation()}
            >
                <header className='invite-member-modal__header'>
                    <h2 className='invite-member-modal__title' id='invite-member-title'>
                        Invitar al espacio de trabajo
                    </h2>
                    <p className='invite-member-modal__subtitle'>
                        Le vamos a enviar un correo con un enlace para unirse.
                        El enlace es válido por 7 días y solo sirve para una
                        cuenta con ese correo.
                    </p>
                    <button
                        className='invite-member-modal__close'
                        type='button'
                        onClick={handleClose}
                        aria-label='Cerrar'
                    >
                        ×
                    </button>
                </header>

                <form className='invite-member-form' onSubmit={handleSubmit} noValidate>
                    <div className='form-field'>
                        <label className='form-field__label' htmlFor='guest_email'>Correo</label>
                        <input
                            className='form-field__input'
                            name='guest_email'
                            id='guest_email'
                            type='email'
                            placeholder='correo@ejemplo.com'
                            autoComplete='off'
                            required
                            value={formState.guest_email}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className='form-field'>
                        <label className='form-field__label' htmlFor='rol'>Rol</label>
                        <select
                            className='form-field__input'
                            name='rol'
                            id='rol'
                            value={formState.rol}
                            onChange={handleInputChange}
                        >
                            {INVITABLE_ROLES.map((rol) => (
                                <option key={rol.value} value={rol.value}>
                                    {rol.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {
                        (validationError || error)
                        &&
                        !loading
                        &&
                        <p className='form-message form-message--error' role='alert'>
                            {validationError || error}
                        </p>
                    }

                    {
                        invitation_sent
                        &&
                        <p className='form-message form-message--success' role='status'>
                            ¡Invitación enviada a {response.data.invitation_created.guest_email}!
                        </p>
                    }

                    <button
                        className={loading ? 'invite-member-button invite-member-button--loading' : 'invite-member-button'}
                        type='submit'
                        disabled={loading || invitation_sent}
                        aria-busy={loading}
                    >
                        {loading ? 'Enviando...' : 'Enviar invitación'}
                    </button>
                </form>
            </section>
        </div>
    )
}

export default InviteMemberModal
