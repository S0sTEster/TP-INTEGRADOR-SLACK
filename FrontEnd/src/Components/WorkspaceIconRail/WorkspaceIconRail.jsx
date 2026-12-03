import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import { get_member_color } from '../../utils/memberColor.util'
import { get_current_user_name } from '../../utils/currentUser.util'
import {
    BotIcon,
    HomeIcon,
    BellIcon,
    FileIcon,
    LayersIcon,
    UserIcon,
    MoonIcon,
    PlusIcon
} from './icons'
import './WorkspaceIconRail.css'


/* Items decorativos del rail, en el mismo orden que la referencia. */
const RAIL_ITEMS = [
    { id: 'slackbot', label: 'Slackbot', Icon: BotIcon },
    { id: 'inicio', label: 'Inicio', Icon: HomeIcon },
    { id: 'actividad', label: 'Actividad', Icon: BellIcon },
    { id: 'archivos', label: 'Archivos', Icon: FileIcon },
    { id: 'agentes', label: 'Agentes y herramientas', Icon: LayersIcon },
    { id: 'administrador', label: 'Administrador', Icon: UserIcon }
]


/* Rail vertical de iconos a la izquierda del sidebar, como en Slack.
   Es puramente decorativo: ningun item tiene comportamiento real. */
export default function WorkspaceIconRail() {
    const { workspaceResponse } = useWorkspaceContext()

    const workspace_name = workspaceResponse?.data?.workspace_selected?.name || ''
    const workspace_initial = workspace_name.charAt(0).toUpperCase() || 'W'

    // Inicial del usuario actual para el avatar de presencia (color de miembro).
    const current_user_name = get_current_user_name()
    const current_user_initial = current_user_name.charAt(0).toUpperCase()

    return (
        <nav className='workspace-icon-rail' aria-label='Navegacion de Slack'>
            <button
                className='workspace-icon-rail__avatar'
                type='button'
                title={workspace_name || 'Espacio de trabajo'}
                tabIndex={-1}
            >
                {workspace_initial}
            </button>

            {RAIL_ITEMS.map(({ id, label, Icon }) => (
                <button
                    key={id}
                    className='workspace-icon-rail__item'
                    type='button'
                    title={label}
                    tabIndex={-1}
                >
                    <span className='workspace-icon-rail__item-icon' aria-hidden='true'>
                        <Icon />
                    </span>
                    <span className='workspace-icon-rail__item-label'>
                        {label}
                    </span>
                </button>
            ))}

            <span className='workspace-icon-rail__spacer' />

            <button
                className='workspace-icon-rail__plus'
                type='button'
                title='Crear nuevo'
                aria-label='Crear nuevo'
                tabIndex={-1}
            >
                <PlusIcon />
            </button>

            <button
                className='workspace-icon-rail__moon'
                type='button'
                title='Cambiar tema'
                aria-label='Cambiar tema'
                tabIndex={-1}
            >
                <MoonIcon />
            </button>

            <span
                className='workspace-icon-rail__presence'
                style={
                    current_user_name
                        ? { backgroundColor: get_member_color(current_user_name) }
                        : undefined
                }
                aria-hidden='true'
            >
                {current_user_initial}
            </span>
        </nav>
    )
}
