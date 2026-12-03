import { Link } from 'react-router'
import useJoinWorkspace from '../../hooks/useJoinWorkspace'
import './JoinWorkspaceScreen.css'

function JoinWorkspaceScreen() {
  const {
    inviteToken,
    workspace_name,
    loading,
    response,
    error
  } = useJoinWorkspace()

  return (
    <main className='join-screen'>
      <section className='join-card' aria-labelledby='join-title'>
        <header className='join-card__header'>
          <div className='join-logo'>
            <svg
              className='join-logo__mark'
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
            <span className='join-logo__word' aria-hidden='true'>slack</span>
          </div>
          <h1 className='join-card__title' id='join-title'>
            Unite a un espacio de trabajo
          </h1>
          <p className='join-card__subtitle'>
            Estamos confirmando tu invitación para que puedas empezar a colaborar.
          </p>
        </header>

        <div className='join-status' aria-busy={loading}>
          {
            loading
            &&
            <>
              <span className='join-spinner' aria-hidden='true' />
              <p className='join-message' role='status'>
                Uniéndote al espacio de trabajo...
              </p>
              <p className='join-message join-message--muted'>
                Esto puede tardar unos segundos.
              </p>
            </>
          }

          {
            !loading && !inviteToken && !response
            &&
            <>
              <span className='join-icon join-icon--error' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <circle cx='12' cy='12' r='9' />
                  <path d='M12 8v5' />
                  <path d='M12 16.5h.01' />
                </svg>
              </span>
              <p className='join-message join-message--error' role='alert'>
                No encontramos el token de invitación en el enlace.
              </p>
              <p className='join-message join-message--muted'>
                Revisá el enlace del correo que te enviamos o pedí una nueva invitación.
              </p>
              <Link className='join-action' to='/home'>
                Ir al inicio
              </Link>
            </>
          }

          {
            response
            &&
            <>
              <span className='join-icon join-icon--success' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='m5 13 4 4L19 7' />
                </svg>
              </span>
              <p className='join-message join-message--success' role='status'>
                ¡Te uniste a {workspace_name || 'tu espacio de trabajo'} correctamente!
              </p>
              <p className='join-message join-message--muted'>
                Te estamos redirigiendo al espacio de trabajo...
              </p>
            </>
          }

          {
            error
            &&
            !loading
            &&
            <>
              <span className='join-icon join-icon--error' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <circle cx='12' cy='12' r='9' />
                  <path d='M12 8v5' />
                  <path d='M12 16.5h.01' />
                </svg>
              </span>
              <p className='join-message join-message--error' role='alert'>
                {error}
              </p>
              <p className='join-message join-message--muted'>
                El enlace puede haber expirado, tu cuenta no coincide con el correo invitado o ya eres miembro.
              </p>
              <Link className='join-action' to='/home'>
                Ir al inicio
              </Link>
            </>
          }
        </div>
      </section>
    </main>
  )
}

export default JoinWorkspaceScreen
