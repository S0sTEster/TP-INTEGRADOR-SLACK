import { useState } from 'react'
import { Link } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { resendVerificationEmail } from '../../services/authService'
import './ResendEmailVerificationScreen.css'

function ResendEmailVerificationScreen() {
  const [email, setEmail] = useState('')
  const [validationError, setValidationError] = useState('')
  const { loading, response, error, sendRequest } = useRequest()

  function handleChange(event) {
    setEmail(event.target.value)
    if (validationError) setValidationError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) {
      setValidationError('Ingresá tu correo electrónico para reenviar el enlace.')
      return
    }
    setValidationError('')
    sendRequest(() => resendVerificationEmail(email.trim()))
  }

  return (
    <main className='resend-screen'>
      <section className='resend-card' aria-labelledby='resend-title'>
        <header className='resend-card__header'>
          <div className='resend-logo'>
            <svg
              className='resend-logo__mark'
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
            <span className='resend-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='resend-card__title' id='resend-title'>
            Reenviá la verificación
          </h1>
          <p className='resend-card__subtitle'>
            Ingresá tu correo y te enviamos un nuevo enlace para verificar tu cuenta.
          </p>
        </header>
        <form className='resend-form' onSubmit={handleSubmit} noValidate>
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
              value={email}
              onChange={handleChange}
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
            className={loading ? 'resend-button resend-button--loading' : 'resend-button'}
            type='submit'
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Enviando...' : 'Reenviar correo'}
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
          <p className='resend-back'>
            <Link to='/login'>Volver a iniciar sesión</Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default ResendEmailVerificationScreen
