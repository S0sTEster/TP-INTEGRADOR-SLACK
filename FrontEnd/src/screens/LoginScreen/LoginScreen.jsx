import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { login } from '../../services/authService'
import './LoginScreen.css'

function LoginScreen() {
  const initial_state = { email: '', password: '' }
  const { formState, handleChangeInput } = useForm(initial_state)
  const { loading, response, error, sendRequest } = useRequest()
  const navigate = useNavigate()
  const [validationError, setValidationError] = useState('')

  function handleInputChange(event) {
    handleChangeInput(event)
    if (validationError) setValidationError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!formState.email.trim() || !formState.password.trim()) {
      setValidationError('Completá todos los campos para poder iniciar sesión.')
      return
    }
    setValidationError('')
    sendRequest(
      () => login(formState.email, formState.password)
    )
    console.log('Usuario intenta iniciar sesion', formState)
  }

  useEffect(
    () => {
      if (response && response.data) {
        localStorage.setItem('auth_token', response.data.auth_token)

        // Si habia una accion pendiente (por ejemplo, aceptar una
        // invitacion a un workspace), volvemos a ella en vez de al home.
        const redirect_after_login = sessionStorage.getItem('redirect_after_login')

        if (redirect_after_login) {
          sessionStorage.removeItem('redirect_after_login')
          navigate(redirect_after_login)
        }
        else {
          navigate('/')
        }
      }
    },
    [response, navigate]
  )

  return (
    <main className='login-screen'>
      <section className='login-card' aria-labelledby='login-title'>
        <header className='login-card__header'>
          <div className='login-logo'>
            <svg
              className='login-logo__mark'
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
            <span className='login-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='login-card__title' id='login-title'>
            Ingresá a tu cuenta
          </h1>
          <p className='login-card__subtitle'>
            Ingresá tu correo y contraseña para continuar.
          </p>
        </header>
        <form className='login-form' onSubmit={handleSubmit} noValidate>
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
              autoComplete='current-password'
              required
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
            className={loading ? 'login-button login-button--loading' : 'login-button'}
            type='submit'
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Cargando...' : 'Iniciar sesión'}
          </button>
          <p className='login-register'>
            ¿No tenés una cuenta? <Link to='/register'>Registrate</Link>
          </p>
          <p className='login-forgot'>
            <Link to='/forgot-password'>¿Olvidaste tu contraseña?</Link>
          </p>
          <p className='login-resend'>
            ¿No verificaste tu correo?{' '}
            <Link to='/resend-email-verification'>Reenviar correo de verificación</Link>
          </p>
          {
            response
            &&
            !loading
            &&
            <p className='form-message form-message--success' role='status'>Inicio de sesión exitoso</p>
          }
        </form>
      </section>
    </main>
  )
}

export default LoginScreen
