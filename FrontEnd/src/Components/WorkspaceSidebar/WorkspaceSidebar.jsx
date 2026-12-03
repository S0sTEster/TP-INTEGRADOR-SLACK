import { useEffect, useRef, useState } from 'react'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import CreateChannelModal from '../CreateChannelModal/CreateChannelModal'
import DeleteWorkspaceModal from '../DeleteWorkspaceModal/DeleteWorkspaceModal'
import EditWorkspaceModal from '../EditWorkspaceModal/EditWorkspaceModal'
import InviteMemberModal from '../InviteMemberModal/InviteMemberModal'
import { get_member_color } from '../../utils/memberColor.util'
import { canManageWorkspace, canDeleteWorkspace } from '../../utils/permissions.utils'
import {
    GearIcon,
    PencilIcon,
    SearchIcon,
    HeadphonesIcon,
    ListIcon,
    GridIcon,
    StarIcon,
    UserPlusIcon
} from './icons'
import './WorkspaceSidebar.css'


function MemberAvatar({ member_name }) {
    return (
        <span
            className='workspace-sidebar__member-avatar'
            style={{ backgroundColor: get_member_color(member_name) }}
            aria-hidden='true'
        >
            {member_name.charAt(0).toUpperCase()}
        </span>
    )
}


const ROLE_LABELS = {
    owner: 'Owner',
    admin: 'Admin',
    user: 'Miembro'
}


function MemberRow({ member }) {
    const rol = member.member_rol
    return (
        <li className='workspace-sidebar__member'>
            <MemberAvatar member_name={member.member_name} />
            <span className='workspace-sidebar__member-name'>
                {member.member_name}
            </span>
            <span
                className={
                    'workspace-sidebar__member-rol'
                    + (rol ? ` workspace-sidebar__member-rol--${rol}` : '')
                }
            >
                {ROLE_LABELS[rol] || rol}
            </span>
        </li>
    )
}


function SectionHeader({ title, icon, addLabel, onAdd, expanded, onToggle }) {
    return (
        <div className='workspace-sidebar__section-header'>
            <button
                className='workspace-sidebar__section-title'
                type='button'
                onClick={onToggle}
                aria-expanded={expanded}
            >
                <span className='workspace-sidebar__section-icon' aria-hidden='true'>
                    {icon}
                </span>
                {title}
                <svg
                    className={
                        'workspace-sidebar__section-chevron'
                        + (expanded ? ' workspace-sidebar__section-chevron--open' : '')
                    }
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    aria-hidden='true'
                >
                    <path d='M6 9l6 6 6-6' />
                </svg>
            </button>
            {onAdd
            &&
            <button
                className='workspace-sidebar__add'
                type='button'
                aria-label={addLabel}
                title={addLabel}
                onClick={onAdd}
            >
                +
            </button>}
        </div>
    )
}


function ChannelRow({ channel, is_selected, onSelect }) {
    return (
        <li className='workspace-sidebar__channel-item'>
            <button
                className={
                    'workspace-sidebar__channel'
                    + (is_selected ? ' workspace-sidebar__channel--selected' : '')
                }
                type='button'
                onClick={() => onSelect(channel.channel_id)}
            >
                <span className='workspace-sidebar__channel-icon' aria-hidden='true'>
                    #
                </span>
                <span className='workspace-sidebar__channel-name'>
                    {channel.channel_name}
                </span>
            </button>
        </li>
    )
}


function SidebarLinkRow({ icon, label, onClick, disabled }) {
    return (
        <li className='workspace-sidebar__item'>
            <button
                className='workspace-sidebar__link'
                type='button'
                title={label}
                onClick={onClick}
                disabled={disabled}
                tabIndex={onClick ? undefined : -1}
            >
                <span className='workspace-sidebar__link-icon' aria-hidden='true'>
                    {icon}
                </span>
                <span className='workspace-sidebar__link-label'>
                    {label}
                </span>
            </button>
        </li>
    )
}


export default function WorkspaceSidebar({ onChannelSelected }) {
    const {
        workspaceResponse,
        membersResponse,
        membersError,
        membersLoading,
        channelsResponse,
        channelsError,
        channelsLoading,
        userRol,
        selected_channel_id,
        setSelectedChannelId
    } = useWorkspaceContext()

    const [showCreateChannelModal, setShowCreateChannelModal] = useState(false)
    const [showInviteMemberModal, setShowInviteMemberModal] = useState(false)
    const [showEditWorkspaceModal, setShowEditWorkspaceModal] = useState(false)
    const [showDeleteWorkspaceModal, setShowDeleteWorkspaceModal] = useState(false)

    const [showWorkspaceInfo, setShowWorkspaceInfo] = useState(false)
    const workspaceInfoRef = useRef(null)

    const [showChannels, setShowChannels] = useState(true)
    const [showMembers, setShowMembers] = useState(true)

    const workspace = workspaceResponse?.data?.workspace_selected
    const workspace_description = workspace?.description?.trim()
    const members = membersResponse?.data?.members || []
    const channels = channelsResponse?.data?.channels || []

    const canCreateChannels = canManageWorkspace(userRol)

    const canInviteMembers = canManageWorkspace(userRol)

    const canEditWorkspace = canManageWorkspace(userRol)

    const canDelete = canDeleteWorkspace(userRol)

    function handleOpenCreateChannelModal() {
        setShowCreateChannelModal(true)
    }

    function handleCloseCreateChannelModal() {
        setShowCreateChannelModal(false)
    }

    function handleOpenInviteMemberModal() {
        setShowInviteMemberModal(true)
    }

    function handleCloseInviteMemberModal() {
        setShowInviteMemberModal(false)
    }

    function handleOpenEditWorkspaceModal() {
        setShowWorkspaceInfo(false)
        setShowEditWorkspaceModal(true)
    }

    function handleCloseEditWorkspaceModal() {
        setShowEditWorkspaceModal(false)
    }

    function handleOpenDeleteWorkspaceModal() {
        setShowWorkspaceInfo(false)
        setShowDeleteWorkspaceModal(true)
    }

    function handleCloseDeleteWorkspaceModal() {
        setShowDeleteWorkspaceModal(false)
    }

    function handleToggleWorkspaceInfo() {
        setShowWorkspaceInfo((prev) => !prev)
    }

    function handleSelectChannel(channel_id) {
        setSelectedChannelId(channel_id)
        onChannelSelected?.()
    }

    useEffect(
        () => {
            if (!showWorkspaceInfo) {
                return
            }

            function handleMouseDown(event) {
                if (workspaceInfoRef.current && !workspaceInfoRef.current.contains(event.target)) {
                    setShowWorkspaceInfo(false)
                }
            }

            document.addEventListener('mousedown', handleMouseDown)
            return () => document.removeEventListener('mousedown', handleMouseDown)
        },
        [showWorkspaceInfo]
    )

    return (
        <aside className='workspace-sidebar'>
            <header className='workspace-sidebar__header' ref={workspaceInfoRef}>
                <div className='workspace-sidebar__header-row'>
                    <button
                        className='workspace-sidebar__workspace'
                        type='button'
                        onClick={handleToggleWorkspaceInfo}
                        aria-expanded={showWorkspaceInfo}
                    >
                        <span className='workspace-sidebar__workspace-name'>
                            {workspace?.name || 'Espacio de trabajo'}
                        </span>
                        <svg
                            className={
                                'workspace-sidebar__chevron'
                                + (showWorkspaceInfo ? ' workspace-sidebar__chevron--open' : '')
                            }
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            aria-hidden='true'
                        >
                            <path d='M6 9l6 6 6-6' />
                        </svg>
                    </button>

                    {canEditWorkspace
                    &&
                    <div className='workspace-sidebar__header-tools'>
                        <button
                            className='workspace-sidebar__tool'
                            type='button'
                            title='Editar el nombre del espacio'
                            aria-label='Editar el nombre del espacio'
                            onClick={handleOpenEditWorkspaceModal}
                        >
                            <PencilIcon />
                        </button>
                    </div>}

                    {canDelete
                    &&
                    <div className='workspace-sidebar__header-tools workspace-sidebar__header-tools--danger'>
                        <button
                            className='workspace-sidebar__tool'
                            type='button'
                            title='Eliminar el espacio de trabajo'
                            aria-label='Eliminar el espacio de trabajo'
                            onClick={handleOpenDeleteWorkspaceModal}
                        >
                            <GearIcon />
                        </button>
                    </div>}
                </div>

                {showWorkspaceInfo
                    && <div
                        className='workspace-sidebar__info-panel'
                        role='dialog'
                        aria-label='Información del espacio de trabajo'
                    >
                        <span className='workspace-sidebar__info-name'>
                            {workspace?.name || 'Espacio de trabajo'}
                        </span>
                        <p className='workspace-sidebar__info-description'>
                            {workspace_description || 'Este espacio de trabajo no tiene descripción.'}
                        </p>
                    </div>}
            </header>

            <div className='workspace-sidebar__search' aria-hidden='true'>
                <SearchIcon />
                <span>Buscar una conversación…</span>
            </div>

            <div className='workspace-sidebar__scroll'>
                <ul className='workspace-sidebar__list'>
                    <SidebarLinkRow
                        icon={<HeadphonesIcon />}
                        label='Junta'
                    />
                    <SidebarLinkRow
                        icon={<ListIcon />}
                        label='Síntesis'
                    />
                    <SidebarLinkRow
                        icon={<GridIcon />}
                        label='Directorios'
                    />
                </ul>

                <ul className='workspace-sidebar__list workspace-sidebar__list--divided'>
                    <SidebarLinkRow
                        icon={<StarIcon />}
                        label='Favoritos'
                    />
                </ul>

                <section className='workspace-sidebar__section'>
                    <SectionHeader
                        title='Canales'
                        icon='#'
                        addLabel='Agregar canal'
                        onAdd={canCreateChannels ? handleOpenCreateChannelModal : undefined}
                        expanded={showChannels}
                        onToggle={() => setShowChannels((prev) => !prev)}
                    />
                    {showChannels
                    &&
                    <ul className='workspace-sidebar__list'>
                        {channelsLoading
                        &&
                        <li className='workspace-sidebar__status'>Cargando...</li>}

                        {channelsError
                        &&
                        <li className='workspace-sidebar__status workspace-sidebar__status--error'>
                            Error: {channelsError}
                        </li>}

                        {!channelsLoading && !channelsError && channels.length === 0
                        &&
                        <li className='workspace-sidebar__status'>
                            Todavia no hay canales.
                        </li>}

                        {!channelsLoading && !channelsError
                        &&
                        channels.map((channel) => (
                            <ChannelRow
                                key={channel.channel_id}
                                channel={channel}
                                is_selected={channel.channel_id === selected_channel_id}
                                onSelect={handleSelectChannel}
                            />
                        ))}

                        {!channelsLoading && !channelsError
                        &&
                        <SidebarLinkRow
                            icon='+'
                            label='Agregar canales'
                            onClick={
                                canCreateChannels
                                    ? handleOpenCreateChannelModal
                                    : undefined
                            }
                            disabled={!canCreateChannels}
                        />}
                    </ul>}
                </section>

                <section className='workspace-sidebar__section'>
                    <SectionHeader
                        title='Miembros'
                        icon='@'
                        addLabel='Agregar miembro'
                        onAdd={canInviteMembers ? handleOpenInviteMemberModal : undefined}
                        expanded={showMembers}
                        onToggle={() => setShowMembers((prev) => !prev)}
                    />
                    {showMembers
                    &&
                    <ul className='workspace-sidebar__list'>
                        {membersLoading
                        &&
                        <li className='workspace-sidebar__status'>Cargando...</li>}

                        {membersError
                        &&
                        <li className='workspace-sidebar__status workspace-sidebar__status--error'>
                            Error: {membersError}
                        </li>}

                        {!membersLoading && !membersError
                        &&
                        members.map((member) => (
                            <MemberRow
                                key={member.member_id}
                                member={member}
                            />
                        ))}
                    </ul>}
                </section>
            </div>

            {canInviteMembers
            &&
            <footer className='workspace-sidebar__footer'>
                <button
                    className='workspace-sidebar__invite'
                    type='button'
                    title='Invitar al espacio de trabajo'
                    onClick={handleOpenInviteMemberModal}
                >
                    <UserPlusIcon />
                    <span>Invitar a miembros</span>
                </button>
            </footer>}

            {showCreateChannelModal
            &&
            <CreateChannelModal onClose={handleCloseCreateChannelModal} />}

            {showInviteMemberModal
            &&
            <InviteMemberModal onClose={handleCloseInviteMemberModal} />}

            {showEditWorkspaceModal
            &&
            <EditWorkspaceModal onClose={handleCloseEditWorkspaceModal} />}

            {showDeleteWorkspaceModal
            &&
            <DeleteWorkspaceModal onClose={handleCloseDeleteWorkspaceModal} />}
        </aside>
    )
}
