import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import useRequest from '../../hooks/useRequest'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import { deleteWorkspace } from '../../services/workspaceService'
import './DeleteWorkspaceModal.css'


/* Modal de confirmacion para eliminar el workspace. Solo se monta para
   el owner; al confirmar, borra el espacio y vuelve a la pantalla home. */
function DeleteWorkspaceModal({ onClose }) {
    const { workspace_id, workspaceResponse } = useWorkspaceContext()
    const navigate = useNavigate()

    const workspace = workspaceResponse?.data?.workspace_selected
    const workspace_name = workspace?.name || 'este espacio de trabajo'

    const { loading, response, error, sendRequest } = useRequest()
    const [validationError, setValidationError] = useState('')

    function handleClose() {
        // Mientras se borra el workspace no dejamos cerrar el modal.
        if (loading) return
        onClose()
    }

    function handleConfirm() {
        setValidationError('')
        sendRequest(() => deleteWorkspace(workspace_id))
    }

    // Al borrar, volvemos al home: la lista de workspaces se vuelve a
    // pedir al montar, asi el eliminado ya no aparece.
    useEffect(
        () => {
            if (response && response.data) {
                navigate('/home')
            }
        },
        [response, navigate]
    )

    return (
        <div
            className='delete-workspace-modal__overlay'
            role='presentation'
            onClick={handleClose}
        >
            <section
                className='delete-workspace-modal'
                role='alertdialog'
                aria-modal='true'
                aria-labelledby='delete-workspace-title'
                onClick={(event) => event.stopPropagation()}
            >
                <header className='delete-workspace-modal__header'>
                    <h2
                        className='delete-workspace-modal__title'
                        id='delete-workspace-title'
                    >
                        Eliminar espacio de trabajo
                    </h2>
                    <button
                        className='delete-workspace-modal__close'
                        type='button'
                        onClick={handleClose}
                        aria-label='Cerrar'
                    >
                        ×
                    </button>
                </header>

                <div className='delete-workspace-modal__body'>
                    <p className='delete-workspace-modal__warning'>
                        Se eliminará <strong>{workspace_name}</strong> y todo
                        su contenido.
                    </p>
                    <p className='delete-workspace-modal__question'>
                        ¿Estás seguro?
                    </p>

                    {
                        (validationError || error)
                        &&
                        !loading
                        &&
                        <p className='form-message form-message--error' role='alert'>
                            {validationError || error}
                        </p>
                    }
                </div>

                <footer className='delete-workspace-modal__actions'>
                    <button
                        className='delete-workspace-button delete-workspace-button--secondary'
                        type='button'
                        onClick={handleClose}
                        disabled={loading}
                    >
                        Cancelar
                    </button>

                    <button
                        className={
                            loading
                                ? 'delete-workspace-button delete-workspace-button--danger delete-workspace-button--loading'
                                : 'delete-workspace-button delete-workspace-button--danger'
                        }
                        type='button'
                        onClick={handleConfirm}
                        disabled={loading}
                        aria-busy={loading}
                    >
                        {loading ? 'Cargando...' : 'Eliminar'}
                    </button>
                </footer>
            </section>
        </div>
    )
}

export default DeleteWorkspaceModal
