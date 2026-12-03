import './TemplateCard.css'

// Tarjeta decorativa de la columna derecha de la homescreen.
// Solo visual: el boton no tiene funcionalidad.
function TemplateCard() {
    return (
        <article className='template-card'>
            <span className='template-card__icon' aria-hidden='true'>
                <svg viewBox='0 0 24 24'>
                    <rect
                        x='4.5'
                        y='3'
                        width='15'
                        height='18'
                        rx='3'
                        fill='none'
                        stroke='#ffffff'
                        strokeWidth='1.8'
                    />
                    <path
                        d='M8 8h8M8 12h8M8 16h5'
                        fill='none'
                        stroke='#ffffff'
                        strokeWidth='1.8'
                        strokeLinecap='round'
                    />
                </svg>
            </span>

            <h2 className='template-card__title'>Comenzar con una plantilla.</h2>
            <p className='template-card__text'>
                Pon en marcha proyectos con un solo clic. Ahorra tiempo con
                plantillas listas para usar.
            </p>

            <button type='button' className='template-card__btn'>
                Explorar plantillas
            </button>
        </article>
    )
}

export default TemplateCard
