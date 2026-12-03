import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { createWorkspace } from '../../services/workspaceService'
import './CreateWorkspaceScreen.css'

const DESCRIPTION_MAX_LENGTH = 1000
const NAME_MAX_LENGTH = 30

function CreateWorkspaceScreen() {
  const initial_state = { name: '', description: '' }
  const { formState, handleChangeInput } = useForm(initial_state)
  const { loading, response, error, sendRequest } = useRequest()
  const [validationError, setValidationError] = useState('')
  const navigate = useNavigate()

  function handleInputChange(event) {
    handleChangeInput(event)
    if (validationError) setValidationError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!formState.name.trim()) {
      setValidationError('Escribe un nombre para tu espacio de trabajo.')
      return
    }
    setValidationError('')
    sendRequest(() => createWorkspace(formState.name, formState.description))
  }

  // Al crear el workspace, volvemos al Home donde aparece en la lista.
  useEffect(() => {
    if (response && response.data) {
      navigate('/')
    }
  }, [response, navigate])

  return (
    <main className='create-workspace-screen'>
      <section className='create-workspace-card' aria-labelledby='create-workspace-title'>
        <header className='create-workspace-card__header'>
          <div className='create-workspace-logo'>
            <svg
              className='create-workspace-logo__mark'
              viewBox='0 0 122.8 122.8'
              role='img'
              aria-label='Slack'
            >
              <path d='M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9z' fill='#E01E5A' />
              <path d='M32.3 77.6c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z' fill='#E01E5A' />
              <path d='M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2z' fill='#36C5F0' />
              <path d='M45.2 32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z' fill='#36C5F0' />
              <path d='M97 45.2c0 7.1 5.8 12.9 12.9 12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2z' fill='#2EB67D' />
              <path d='M90.5 45.2c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9 12.9 5.8 12.9 12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z' fill='#2EB67D' />
              <path d='M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9z' fill='#ECB22E' />
              <path d='M77.6 90.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z' fill='#ECB22E' />
            </svg>
            <span className='create-workspace-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='create-workspace-card__title' id='create-workspace-title'>
            Asigna un nombre a tu espacio de trabajo de Slack
          </h1>
          <p className='create-workspace-card__subtitle'>
            Elige algo que tu equipo reconozca fácilmente, como el nombre de la empresa o del equipo. Puedes modificarlo cuando quieras.
          </p>
        </header>
        <form className='create-workspace-form' onSubmit={handleSubmit} noValidate>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor='name'>Nombre del espacio de trabajo</label>
            <input
              className='form-field__input'
              name='name'
              id='name'
              type='text'
              placeholder='Nombre del espacio de trabajo'
              autoComplete='off'
              required
              maxLength={NAME_MAX_LENGTH}
              value={formState.name}
              onChange={handleInputChange}
            />
          </div>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor='description'>Descripción</label>
            <textarea
              className='form-field__input form-field__textarea'
              name='description'
              id='description'
              placeholder='Descripción (opcional)'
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
            className={loading ? 'create-workspace-button create-workspace-button--loading' : 'create-workspace-button'}
            type='submit'
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Cargando...' : 'Crear espacio de trabajo'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default CreateWorkspaceScreen
