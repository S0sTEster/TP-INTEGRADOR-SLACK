import { useEffect, useState } from 'react'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import { createChannel } from '../../services/channelService'
import './CreateChannelModal.css'

const DESCRIPTION_MAX_LENGTH = 1000
const NAME_MAX_LENGTH = 30

function CreateChannelModal({ onClose }) {
    const { workspace_id, refreshChannels } = useWorkspaceContext()

    const initial_state = { name: '', description: '' }
    const { formState, handleChangeInput } = useForm(initial_state)
    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')

    function handleInputChange(event) {
        handleChangeInput(event)
        if (validationError) setValidationError('')
    }

    function handleClose() {
        // Mientras se crea el canal no dejamos cerrar el modal.
        if (loading) return
        onClose()
    }

    async function handleSubmit(event) {
        event.preventDefault()
        if (!formState.name.trim()) {
            setValidationError('Escribe un nombre para el canal.')
            return
        }
        setValidationError('')
        sendRequest(() => createChannel(workspace_id, formState.name, formState.description))
    }

    // Al crear el canal, refrescamos la lista del contexto y cerramos el modal.
    useEffect(
        () => {
            if (response && response.data) {
                refreshChannels()
                onClose()
            }
        },
        [response, refreshChannels, onClose]
    )

    return (
        <div
            className='create-channel-modal__overlay'
            role='presentation'
            onClick={handleClose}
        >
            <section
                className='create-channel-modal'
                role='dialog'
                aria-modal='true'
                aria-labelledby='create-channel-title'
                onClick={(event) => event.stopPropagation()}
            >
                <header className='create-channel-modal__header'>
                    <h2 className='create-channel-modal__title' id='create-channel-title'>
                        Crear un canal
                    </h2>
                    <p className='create-channel-modal__subtitle'>
                        Los canales son donde tu equipo se comunica. Elige un nombre
                        que refleje su tema, como #marketing o #proyecto-x.
                    </p>
                    <button
                        className='create-channel-modal__close'
                        type='button'
                        onClick={handleClose}
                        aria-label='Cerrar'
                    >
                        ×
                    </button>
                </header>

                <form className='create-channel-form' onSubmit={handleSubmit} noValidate>
                    <div className='form-field'>
                        <label className='form-field__label' htmlFor='name'>Nombre</label>
                        <input
                            className='form-field__input'
                            name='name'
                            id='name'
                            type='text'
                            placeholder='Por ejemplo: planificacion'
                            autoComplete='off'
                            required
                            maxLength={NAME_MAX_LENGTH}
                            value={formState.name}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className='form-field'>
                        <label className='form-field__label' htmlFor='description'>
                            Descripción <span className='form-field__label-optional'>(opcional)</span>
                        </label>
                        <textarea
                            className='form-field__input form-field__textarea'
                            name='description'
                            id='description'
                            placeholder='¿De qué trata este canal?'
                            autoComplete='off'
                            rows={4}
                            maxLength={DESCRIPTION_MAX_LENGTH}
                            value={formState.description}
                            onChange={handleInputChange}
                        />
                        <span className='form-field__counter' aria-live='polite'>
                            {formState.description.length}/{DESCRIPTION_MAX_LENGTH}
                        </span>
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

                    <button
                        className={loading ? 'create-channel-button create-channel-button--loading' : 'create-channel-button'}
                        type='submit'
                        disabled={loading}
                        aria-busy={loading}
                    >
                        {loading ? 'Cargando...' : 'Crear canal'}
                    </button>
                </form>
            </section>
        </div>
    )
}

export default CreateChannelModal
