import { useState } from 'react'
import { Link } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { register } from '../../services/authService'
import './RegisterScreen.css'

function RegisterScreen() {
  const initial_state = { name: '', email: '', password: '' }
  const { formState, handleChangeInput } = useForm(initial_state)
  const { loading, response, error, sendRequest } = useRequest()
  const [validationError, setValidationError] = useState('')

  function handleInputChange(event) {
    handleChangeInput(event)
    if (validationError) setValidationError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (
      !formState.name.trim()
      || !formState.email.trim()
      || !formState.password.trim()
    ) {
      setValidationError('Completá todos los campos para poder registrarte.')
      return
    }
    setValidationError('')

    if (formState.password.length < 8) {
      setValidationError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    setValidationError('')
    sendRequest(
      () => register(formState.name, formState.email, formState.password)
    )
    console.log('Usuario intenta registrarse', formState)
  }

  return (
    <main className='register-screen'>
      <section className='register-card' aria-labelledby='register-title'>
        <header className='register-card__header'>
          <div className='register-logo'>
            <svg
              className='register-logo__mark'
              viewBox='0 0 122.8 122.8'
              role='img'
              aria-label='Slack'
            >
              <path d='M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9z' fill='#E01E5A' />
              <path d='M32.3 77.6c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z' fill='#E01E5A' />
              <path d='M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2z' fill='#36C5F0' />
              <path d='M45.2 32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z' fill='#36C5F0' />
              <path d='M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2z' fill='#2EB67D' />
              <path d='M90.5 45.2c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z' fill='#2EB67D' />
              <path d='M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9z' fill='#ECB22E' />
              <path d='M77.6 90.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z' fill='#ECB22E' />
            </svg>
            <span className='register-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='register-card__title' id='register-title'>
            Primero, creá tu cuenta
          </h1>
          <p className='register-card__subtitle'>
            Completá tus datos para empezar a usar Slack.
          </p>
        </header>
        <form className='register-form' onSubmit={handleSubmit} noValidate>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor="name">Nombre de usuario</label>
            <input
              className='form-field__input'
              name='name'
              id='name'
              type='text'
              placeholder='Nombre de usuario'
              autoComplete='username'
              required
              value={formState.name}
              onChange={handleInputChange}
            />
          </div>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor="email">Email</label>
            <input
              className='form-field__input'
              name='email'
              id='email'
              type='email'
              placeholder='tucorreo@ejemplo.com'
              autoComplete='email'
              required
              value={formState.email}
              onChange={handleInputChange}
            />
          </div>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor="password">Contraseña</label>
            <input
              className='form-field__input'
              name='password'
              id='password'
              type='password'
              placeholder='Contraseña'
              autoComplete='new-password'
              required
              minLength={8}
              value={formState.password}
              onChange={handleInputChange}
            />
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
            className={loading ? 'register-button register-button--loading' : 'register-button'}
            type='submit'
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Cargando...' : 'Continuar'}
          </button>
          <p className='register-login'>
            ¿Ya tenés una cuenta? <Link to='/login'>Iniciar sesión</Link>
          </p>
          {
            response
            &&
            !loading
            &&
            <p className='form-message form-message--success' role='status'>
              Registro exitoso. Revisá tu correo electrónico para verificar la cuenta.
            </p>
          }
        </form>
      </section>
    </main>
  )
}
export default RegisterScreen
