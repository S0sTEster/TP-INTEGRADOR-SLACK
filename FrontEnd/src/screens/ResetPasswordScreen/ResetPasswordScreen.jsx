import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { resetPassword } from '../../services/authService'
import './ResetPasswordScreen.css'

function ResetPasswordScreen() {
  const [searchParams] = useSearchParams()
  const reset_token = searchParams.get('reset_token')

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [validationError, setValidationError] = useState('')
  const { loading, response, error, sendRequest } = useRequest()

  function handlePasswordChange(event) {
    setPassword(event.target.value)
    if (validationError) setValidationError('')
  }

  function handleConfirmPasswordChange(event) {
    setConfirmPassword(event.target.value)
    if (validationError) setValidationError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!password.trim() || !confirmPassword.trim()) {
      setValidationError('Completá ambos campos para restablecer tu contraseña.')
      return
    }

    if (password !== confirmPassword) {
      setValidationError('Las contraseñas no coinciden.')
      return
    }

    if (password.length < 8) {
      setValidationError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    setValidationError('')
    sendRequest(() => resetPassword(reset_token, password))
  }

  return (
    <main className='reset-screen'>
      <section className='reset-card' aria-labelledby='reset-title'>
        <header className='reset-card__header'>
          <div className='reset-logo'>
            <svg
              className='reset-logo__mark'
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
            <span className='reset-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='reset-card__title' id='reset-title'>
            Creá una nueva contraseña
          </h1>
          <p className='reset-card__subtitle'>
            Ingresá tu nueva contraseña y confirmala para restablecer el acceso a tu cuenta.
          </p>
        </header>
        <form className='reset-form' onSubmit={handleSubmit} noValidate>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor="password">Nueva contraseña</label>
            <input
              className='form-field__input'
              name='password'
              id='password'
              type='password'
              placeholder='Nueva contraseña'
              autoComplete='new-password'
              required
              minLength={8}
              value={password}
              onChange={handlePasswordChange}
            />
          </div>
          <div className='form-field'>
            <label className='visually-hidden' htmlFor="confirmPassword">Confirmar nueva contraseña</label>
            <input
              className='form-field__input'
              name='confirmPassword'
              id='confirmPassword'
              type='password'
              placeholder='Confirmar nueva contraseña'
              autoComplete='new-password'
              required
              minLength={8}
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
            />
          </div>
          {
            !reset_token
            &&
            <p className='form-message form-message--error' role='alert'>
              Falta el token de restablecimiento. Abrí el enlace que te enviamos por correo.
            </p>
          }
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
            className={loading ? 'reset-button reset-button--loading' : 'reset-button'}
            type='submit'
            disabled={loading || !reset_token}
            aria-busy={loading}
          >
            {loading ? 'Restableciendo...' : 'Restablecer contraseña'}
          </button>
          {
            response
            &&
            !loading
            &&
            !validationError
            &&
            <p className='form-message form-message--success' role='status'>
              {response.message}
            </p>
          }
          <p className='reset-back'>
            <Link to='/login'>Volver a iniciar sesión</Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default ResetPasswordScreen
