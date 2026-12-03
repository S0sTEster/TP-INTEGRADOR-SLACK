import { useEffect, useState } from 'react'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import { updateWorkspace } from '../../services/workspaceService'
import './EditWorkspaceModal.css'

const DESCRIPTION_MAX_LENGTH = 1000
const NAME_MAX_LENGTH = 30

function EditWorkspaceModal({ onClose }) {
    const { workspace_id, workspaceResponse, refreshWorkspace } = useWorkspaceContext()

    // El modal solo se monta cuando el workspace ya esta cargado, asi que
    // precargamos el formulario con sus datos actuales.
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

    function handleClose() {
        // Mientras se guardan los cambios no dejamos cerrar el modal.
        if (loading) return
        onClose()
    }

    async function handleSubmit(event) {
        event.preventDefault()
        if (!formState.name.trim()) {
            setValidationError('Escribe un nombre para el workspace.')
            return
        }
        setValidationError('')
        sendRequest(() => updateWorkspace(workspace_id, formState.name, formState.description))
    }

    // Al actualizar, refrescamos el workspace del contexto y cerramos el modal.
    useEffect(
        () => {
            if (response && response.data) {
                refreshWorkspace()
                onClose()
            }
        },
        [response, refreshWorkspace, onClose]
    )

    return (
        <div
            className='edit-workspace-modal__overlay'
            role='presentation'
            onClick={handleClose}
        >
            <section
                className='edit-workspace-modal'
                role='dialog'
                aria-modal='true'
                aria-labelledby='edit-workspace-title'
                onClick={(event) => event.stopPropagation()}
            >
                <header className='edit-workspace-modal__header'>
                    <h2 className='edit-workspace-modal__title' id='edit-workspace-title'>
                        Editar espacio de trabajo
                    </h2>
                    <p className='edit-workspace-modal__subtitle'>
                        Cambia el nombre y la descripcion de tu espacio de trabajo.
                        Los cambios son visibles para todos los miembros.
                    </p>
                    <button
                        className='edit-workspace-modal__close'
                        type='button'
                        onClick={handleClose}
                        aria-label='Cerrar'
                    >
                        ×
                    </button>
                </header>

                <form className='edit-workspace-form' onSubmit={handleSubmit} noValidate>
                    <div className='form-field'>
                        <label className='form-field__label' htmlFor='name'>Nombre</label>
                        <input
                            className='form-field__input'
                            name='name'
                            id='name'
                            type='text'
                            placeholder='Nombre del workspace'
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
                            placeholder='¿De qué trata este espacio de trabajo?'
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
                        className={loading ? 'edit-workspace-button edit-workspace-button--loading' : 'edit-workspace-button'}
                        type='submit'
                        disabled={loading}
                        aria-busy={loading}
                    >
                        {loading ? 'Cargando...' : 'Guardar cambios'}
                    </button>
                </form>
            </section>
        </div>
    )
}

export default EditWorkspaceModal
