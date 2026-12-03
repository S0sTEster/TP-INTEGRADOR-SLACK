import './HomeNav.css'

// Logo simplificado de Slack: cuatro barras redondeadas en los
// colores de la marca, giradas como el "#" caracteristico.
export function SlackMark() {
    return (
        <svg className='home-nav__mark' viewBox='-6 -6 36 36' aria-hidden='true'>
            <g transform='rotate(20 12 12)'>
                <rect x='6.8' y='-4' width='4.4' height='32' rx='2.2' fill='#e01e5a' />
                <rect x='12.8' y='-4' width='4.4' height='32' rx='2.2' fill='#36c5f0' />
                <rect x='-4' y='6.8' width='32' height='4.4' rx='2.2' fill='#ecb22e' />
                <rect x='-4' y='12.8' width='32' height='4.4' rx='2.2' fill='#2eb67d' />
            </g>
        </svg>
    )
}


function Caret() {
    return (
        <svg className='home-nav__caret' viewBox='0 0 12 12' aria-hidden='true'>
            <path
                d='M2.5 4.5 6 8l3.5-3.5'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.6'
                strokeLinecap='round'
                strokeLinejoin='round'
            />
        </svg>
    )
}


// Barra superior decorativa de la homescreen.
// Solo visual: ningun item tiene navegacion real.
function HomeNav() {
    return (
        <header className='home-nav'>
            <div className='home-nav__logo'>
                <SlackMark />
                <span className='home-nav__brand'>slack</span>
            </div>

            <nav className='home-nav__menu' aria-hidden='true'>
                <button type='button' className='home-nav__item'>
                    Producto <Caret />
                </button>
                <button type='button' className='home-nav__item'>
                    Soluciones <Caret />
                </button>
                <button type='button' className='home-nav__item'>
                    Empresa
                </button>
                <button type='button' className='home-nav__item'>
                    Recursos <Caret />
                </button>
                <button type='button' className='home-nav__item'>
                    Precios
                </button>
            </nav>

            <div className='home-nav__actions'>
                <button type='button' className='home-nav__btn'>
                    HABLAR CON VENTAS
                </button>
                <button type='button' className='home-nav__btn home-nav__btn--solid'>
                    CREAR UN NUEVO ESPACIO DE TRABAJO
                </button>
            </div>
        </header>
    )
}

export default HomeNav
