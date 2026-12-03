import { Link } from 'react-router'
import useWorkspaceList from '../../hooks/useWorkspaceList'
import './WorkspaceList.css'

// Paleta de colores para los recuadros de iniciales de los miembros.
const MEMBER_COLORS = [
    '#36c5f0',
    '#2eb67d',
    '#ecb22e',
    '#e01e5a',
    '#611f69',
    '#1264a3'
]

// Cantidad maxima de recuadros de miembros visibles por fila.
const MAX_VISIBLE_MEMBERS = 4


function get_member_color(member_name) {
    let hash = 0
    for (const char of member_name) {
        hash = (hash * 31 + char.charCodeAt(0)) % MEMBER_COLORS.length
    }
    return MEMBER_COLORS[hash]
}


function MemberInitial({ member_name }) {
    return (
        <span
            className='workspace-row__member'
            style={{ backgroundColor: get_member_color(member_name) }}
            title={member_name}
        >
            {member_name.charAt(0).toUpperCase()}
        </span>
    )
}


// Logo de los espacios de trabajo: formas geometricas azules y verdes.
function WorkspaceAvatar() {
    return (
        <svg
            className='workspace-row__avatar'
            viewBox='0 0 76 82'
            aria-hidden='true'
        >
            <rect x='0' y='0' width='27' height='82' rx='13.5' fill='#36c5f0' />
            <path d='M46 0 H76 V34 H64 A18 18 0 0 1 46 16 Z' fill='#2eb67d' />
            <rect x='46' y='48' width='30' height='34' rx='13.5' fill='#2eb67d' />
        </svg>
    )
}


function WorkspaceRow({ workspace }) {
    const members = workspace.members || []
    const visible_members = members.slice(0, MAX_VISIBLE_MEMBERS)
    const member_count = members.length

    return (
        // Al clickear lleva al detalle del workspace (/workspace/:workspace_id).
        <Link to={`/workspace/${workspace._id}`} className='workspace-row'>
            <WorkspaceAvatar />

            <div className='workspace-row__info'>
                <h3 className='workspace-row__name'>{workspace.name}</h3>
                <div className='workspace-row__meta'>
                    <div className='workspace-row__members'>
                        {visible_members.map((member) => (
                            <MemberInitial
                                key={member.member_id}
                                member_name={member.member_name}
                            />
                        ))}
                    </div>
                    <span className='workspace-row__count'>
                        {member_count === 1 ? '1 miembro' : `${member_count} miembros`}
                    </span>
                </div>
            </div>

            <span className='workspace-row__arrow' aria-hidden='true'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                    <path d='M5 12h14' />
                    <path d='M13 6l6 6-6 6' />
                </svg>
            </span>
        </Link>
    )
}


export default function WorkspaceList() {

    const {
        workspaces_error,
        workspaces_loading,
        workspaces_response,
        reloadWorkspaces
    } = useWorkspaceList()



    if (workspaces_loading) {
        return <span className='workspace-list__status'>Cargando...</span>
    }
    else if (workspaces_error) {
        return <div className='workspace-list__status'>
            <span className='error-text'>Error: {workspaces_error}</span>
            <button className='workspace-list__retry' onClick={reloadWorkspaces}> Recargar </button>
        </div>
    }
    else if (!workspaces_response) {
        return <div className='workspace-list__status'>
            <span className='error-text'>Error: Ocurrio un problema al obtener la lista de espacios de trabajo</span>
            <button className='workspace-list__retry' onClick={reloadWorkspaces}> Recargar </button>
        </div>
    }
    else if (workspaces_response.data.workspaces.length === 0) {
        return <p className='workspace-list__status'>Aún no creaste ningún espacio de trabajo</p>
    }
    else {
        return <div className='workspace-list'>
            {workspaces_response.data.workspaces.map((workspace) => (
                <WorkspaceRow key={workspace._id} workspace={workspace} />
            ))}
        </div>
    }
}
