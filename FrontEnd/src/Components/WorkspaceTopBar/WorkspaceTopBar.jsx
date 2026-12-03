import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import './WorkspaceTopBar.css'


/* Iconos decorativos de la barra superior (estilo feather, currentColor). */

function ArrowLeftIcon() {
    return (
        <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
        >
            <line x1='19' y1='12' x2='5' y2='12' />
            <polyline points='12 19 5 12 12 5' />
        </svg>
    )
}


function ArrowRightIcon() {
    return (
        <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
        >
            <line x1='5' y1='12' x2='19' y2='12' />
            <polyline points='12 5 19 12 12 19' />
        </svg>
    )
}


function ClockIcon() {
    return (
        <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
        >
            <circle cx='12' cy='12' r='10' />
            <polyline points='12 6 12 12 16 14' />
        </svg>
    )
}


function SearchIcon({ size = 15 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
        >
            <circle cx='11' cy='11' r='8' />
            <line x1='21' y1='21' x2='16.65' y2='16.65' />
        </svg>
    )
}


/* Barra superior decorativa, como la ventana de Slack: navegacion,
   busqueda del workspace y avatar a la derecha. Sin comportamiento real. */
export default function WorkspaceTopBar() {
    const { workspaceResponse } = useWorkspaceContext()

    const workspace_name = workspaceResponse?.data?.workspace_selected?.name || ''

    return (
        <header className='workspace-topbar'>
            <div className='workspace-topbar__nav'>
                <button
                    className='workspace-topbar__icon-button'
                    type='button'
                    title='Atras'
                    aria-label='Atras'
                    tabIndex={-1}
                >
                    <ArrowLeftIcon />
                </button>

                <button
                    className='workspace-topbar__icon-button'
                    type='button'
                    title='Adelante'
                    aria-label='Adelante'
                    tabIndex={-1}
                >
                    <ArrowRightIcon />
                </button>

                <button
                    className='workspace-topbar__icon-button'
                    type='button'
                    title='Historial'
                    aria-label='Historial'
                    tabIndex={-1}
                >
                    <ClockIcon />
                </button>
            </div>

            <div className='workspace-topbar__search'>
                <SearchIcon />
                <span className='workspace-topbar__search-text'>
                    Buscar en {workspace_name || 'espacio de trabajo'}
                </span>
            </div>

            <div className='workspace-topbar__right'>
                <button
                    className='workspace-topbar__help'
                    type='button'
                    title='Ayuda'
                    aria-label='Ayuda'
                    tabIndex={-1}
                >
                    ?
                </button>
            </div>
        </header>
    )
}
