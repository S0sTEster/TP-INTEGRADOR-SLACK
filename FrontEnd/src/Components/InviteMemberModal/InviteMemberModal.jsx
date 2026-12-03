import useInviteMember from '../../hooks/useInviteMember'
import './InviteMemberModal.css'

const INVITABLE_ROLES = [
    { value: 'user', label: 'Miembro' },
    { value: 'admin', label: 'Administrador' }
]

function InviteMemberModal({ onClose }) {
    const {
        formState,
        handleInputChange,
        handleSubmit,
        loading,
        error,
        validationError,
        invitation_sent,
        invited_email,
        can_invite_admins
    } = useInviteMember(onClose)

    const available_roles = can_invite_admins
        ? INVITABLE_ROLES
        : INVITABLE_ROLES.filter((rol) => rol.value !== 'admin')

    function handleClose() {
        if (loading) return
        onClose()
    }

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
                            {available_roles.map((rol) => (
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
                            ¡Invitación enviada a {invited_email}!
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
