import { useEffect, useRef } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { verifyEmail } from '../../services/authService'
import './VerifyEmailScreen.css'

const REDIRECT_DELAY_MS = 2500

function VerifyEmailScreen() {
  const [searchParams] = useSearchParams()
  const verificationToken = searchParams.get('verification_token')
  const { loading, response, error, sendRequest } = useRequest()
  const navigate = useNavigate()
  const requestSent = useRef(false)

  useEffect(() => {
    if (!verificationToken || requestSent.current) {
      return
    }

    requestSent.current = true
    sendRequest(() => verifyEmail(verificationToken))
  }, [verificationToken, sendRequest])

  useEffect(() => {
    if (!response) {
      return
    }

    const redirectTimeout = setTimeout(
      () => navigate('/login', { replace: true }),
      REDIRECT_DELAY_MS
    )

    return () => clearTimeout(redirectTimeout)
  }, [response, navigate])

  const hasToken = Boolean(verificationToken)
  const isVerifying = hasToken && (loading || (!response && !error))

  return (
    <main className='verify-screen'>
      <section className='verify-card' aria-labelledby='verify-title'>
        <header className='verify-card__header'>
          <div className='verify-logo'>
            <svg
              className='verify-logo__mark'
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
            <span className='verify-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='verify-card__title' id='verify-title'>
            Verificá tu correo
          </h1>
          <p className='verify-card__subtitle'>
            Estamos confirmando tu cuenta para que puedas empezar a usar Slack.
          </p>
        </header>

        <div className='verify-status' aria-busy={isVerifying}>
          {
            isVerifying
            &&
            <>
              <span className='verify-spinner' aria-hidden='true' />
              <p className='verify-message' role='status'>
                Verificando tu correo electrónico...
              </p>
              <p className='verify-message verify-message--muted'>
                Esto puede tardar unos segundos.
              </p>
            </>
          }

          {
            !hasToken
            &&
            <>
              <span className='verify-icon verify-icon--error' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <circle cx='12' cy='12' r='9' />
                  <path d='M12 8v5' />
                  <path d='M12 16.5h.01' />
                </svg>
              </span>
              <p className='verify-message verify-message--error' role='alert'>
                No encontramos el token de verificación en el enlace.
              </p>
              <p className='verify-message verify-message--muted'>
                Revisá el enlace del correo que te enviamos o volvé a registrarte.
              </p>
              <Link className='verify-action' to='/login'>
                Ir a iniciar sesión
              </Link>
            </>
          }

          {
            response
            &&
            <>
              <span className='verify-icon verify-icon--success' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='m5 13 4 4L19 7' />
                </svg>
              </span>
              <p className='verify-message verify-message--success' role='status'>
                ¡Tu correo fue verificado correctamente!
              </p>
              <p className='verify-message verify-message--muted'>
                Te estamos redirigiendo a iniciar sesión...
              </p>
            </>
          }

          {
            error
            &&
            <>
              <span className='verify-icon verify-icon--error' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <circle cx='12' cy='12' r='9' />
                  <path d='M12 8v5' />
                  <path d='M12 16.5h.01' />
                </svg>
              </span>
              <p className='verify-message verify-message--error' role='alert'>
                {error}
              </p>
              <p className='verify-message verify-message--muted'>
                El enlace puede haber expirado o ya fue utilizado.
              </p>
              <Link className='verify-action' to='/login'>
                Volver a iniciar sesión
              </Link>
            </>
          }
        </div>
      </section>
    </main>
  )
}

export default VerifyEmailScreen
