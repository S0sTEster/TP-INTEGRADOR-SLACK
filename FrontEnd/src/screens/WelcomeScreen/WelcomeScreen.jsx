import { Link, useNavigate } from 'react-router'
import './WelcomeScreen.css'

function WelcomeScreen() {
  const navigate = useNavigate()

  function handleComenzar() {
    navigate('/register')
  }

  return (
    <main className='welcome-screen'>
      <header className='welcome-navbar'>
        <div className='welcome-navbar__left'>
          <div className='welcome-logo'>
            <svg
              className='welcome-logo__mark'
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
            <div className='welcome-logo__text'>
              <span className='welcome-logo__word' aria-hidden='true'>slack</span>
              <span className='welcome-logo__from' aria-hidden='true'>from ∙ Salesforce</span>
            </div>
          </div>
          <nav className='welcome-nav' aria-label='Navegación principal'>
            <span className='welcome-nav__item'>
              Producto
              <svg className='welcome-nav__caret' viewBox='0 0 16 16' aria-hidden='true'>
                <path d='M4 6l4 4 4-4' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round' />
              </svg>
            </span>
            <span className='welcome-nav__item'>
              Soluciones
              <svg className='welcome-nav__caret' viewBox='0 0 16 16' aria-hidden='true'>
                <path d='M4 6l4 4 4-4' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round' />
              </svg>
            </span>
            <span className='welcome-nav__item'>Empresa</span>
            <span className='welcome-nav__item'>
              Recursos
              <svg className='welcome-nav__caret' viewBox='0 0 16 16' aria-hidden='true'>
                <path d='M4 6l4 4 4-4' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round' />
              </svg>
            </span>
            <span className='welcome-nav__item'>Precios</span>
          </nav>
        </div>
        <div className='welcome-navbar__right'>
          <Link className='welcome-navbar__login' to='/login'>Iniciar sesión</Link>
          <span className='welcome-button welcome-button--outline'>Solicitar demo</span>
          <button
            className='welcome-button welcome-button--solid'
            type='button'
            onClick={handleComenzar}
          >
            Comenzar
          </button>
        </div>
      </header>

      <section className='welcome-hero' aria-labelledby='welcome-title'>
        <h1 className='welcome-hero__title' id='welcome-title'>
          Tus colegas y agentes de IA trabajando juntos
        </h1>
        <p className='welcome-hero__subtitle'>
          Tu equipo se conecta en Slack. Sus habilidades se multiplican con Slackbot.
        </p>
        <button
          className='welcome-hero__cta'
          type='button'
          onClick={handleComenzar}
        >
          Comenzar
        </button>
      </section>

      <section className='welcome-trust' aria-label='Equipos que confían en Slack'>
        <p className='welcome-trust__label'>Con la confianza de equipos de primer nivel</p>
        <ul className='welcome-trust__logos'>
          <li className='welcome-trust__logo welcome-trust__logo--gm'>GM</li>
          <li className='welcome-trust__logo welcome-trust__logo--openai'>OpenAI</li>
          <li className='welcome-trust__logo welcome-trust__logo--target'>◎</li>
          <li className='welcome-trust__logo welcome-trust__logo--paramount'>Paramount</li>
          <li className='welcome-trust__logo welcome-trust__logo--stripe'>stripe</li>
          <li className='welcome-trust__logo welcome-trust__logo--ibm'>IBM</li>
        </ul>
      </section>
    </main>
  )
}

export default WelcomeScreen
