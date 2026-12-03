import { Link } from 'react-router'
import HomeNav, { SlackMark } from '../../Components/HomeNav/HomeNav'
import TemplateCard from '../../Components/TemplateCard/TemplateCard'
import WorkspaceList from '../../Components/WorkspaceList/WorkspaceList'
import './HomeScreen.css'

// Icono de grilla para la etiqueta "Mis espacios de trabajo".
function GridIcon() {
    return (
        <svg
            className='home-section-label__icon'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
        >
            <rect x='3' y='3' width='7' height='7' rx='1' />
            <rect x='14' y='3' width='7' height='7' rx='1' />
            <rect x='3' y='14' width='7' height='7' rx='1' />
            <rect x='14' y='14' width='7' height='7' rx='1' />
        </svg>
    )
}


function HomeScreen() {
    return (
        <div className='home-screen'>
            {/* Barra superior decorativa, sin navegacion real */}
            <HomeNav />

            <section className='home-hero'>
                <h1 className='home-hero__title'>¡Hola de nuevo! 👋</h1>
                <p className='home-hero__subtitle'>
                    Elige un espacio de trabajo para comenzar.
                </p>
            </section>

            <main className='home-content'>
                {/* Columna izquierda: lista de espacios de trabajo */}
                <section className='home-content__column home-content__column--list'>
                    <p className='home-section-label'>
                        <GridIcon />
                        Mis espacios de trabajo
                    </p>

                    <div className='home-panel'>
                        <header className='home-panel__header'>
                            <span className='home-panel__tab'>
                                Espacios de trabajo
                            </span>
                        </header>

                        <div className='home-panel__body'>
                            <p className='home-panel__section-title'>
                                Listo para comenzar
                            </p>
                            <WorkspaceList />
                        </div>

                        <footer className='home-panel__footer'>
                            <Link to='/workspaces/new' className='home-panel__link'>
                                Crear un nuevo espacio de trabajo
                            </Link>
                            <p className='home-panel__footer-hint'>
                                ¿No encuentras tu espacio de trabajo?{' '}
                                <button className='home-panel__link'>
                                    Prueba con otro correo electrónico
                                </button>
                            </p>
                        </footer>
                    </div>
                </section>

                {/* Columna derecha: tarjeta decorativa de plantillas */}
                <aside className='home-content__column home-content__column--aside'>
                    <p className='home-section-label'>
                        <SlackMark />
                        espacio 2
                    </p>
                    <TemplateCard />
                </aside>
            </main>
        </div>
    )
}

export default HomeScreen
