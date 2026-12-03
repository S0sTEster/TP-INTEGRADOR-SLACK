import { useState } from 'react'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import CreateChannelModal from '../CreateChannelModal/CreateChannelModal'
import InviteMemberModal from '../InviteMemberModal/InviteMemberModal'
import { get_member_color } from '../../utils/memberColor.util'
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


function MemberRow({ member }) {
    return (
        <li className='workspace-sidebar__member'>
            <MemberAvatar member_name={member.member_name} />
            <span className='workspace-sidebar__member-name'>
                {member.member_name}
            </span>
            <span className='workspace-sidebar__member-rol'>
                {member.member_rol}
            </span>
        </li>
    )
}


function SectionHeader({ title, icon, addLabel, onAdd }) {
    return (
        <div className='workspace-sidebar__section-header'>
            <button className='workspace-sidebar__section-title' type='button'>
                <span className='workspace-sidebar__section-icon' aria-hidden='true'>
                    {icon}
                </span>
                {title}
            </button>
            {/* Si recibe onAdd abre el dialogo de creacion; si no, queda visual. */}
            <button
                className='workspace-sidebar__add'
                type='button'
                aria-label={addLabel}
                title={addLabel}
                onClick={onAdd}
            >
                +
            </button>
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


export default function WorkspaceSidebar() {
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

    const workspace = workspaceResponse?.data?.workspace_selected
    const members = membersResponse?.data?.members || []
    const channels = channelsResponse?.data?.channels || []

    // Solo owners o admins pueden crear canales.
    const canCreateChannels = userRol === 'owner' || userRol === 'admin'

    // Solo owners o admins pueden invitar a nuevas personas.
    const canInviteMembers = userRol === 'owner' || userRol === 'admin'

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

    return (
        <aside className='workspace-sidebar'>
            <header className='workspace-sidebar__header'>
                <button className='workspace-sidebar__workspace' type='button'>
                    <span className='workspace-sidebar__workspace-name'>
                        {workspace?.name || 'Espacio de trabajo'}
                    </span>
                    <svg
                        className='workspace-sidebar__chevron'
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
            </header>

            <div className='workspace-sidebar__scroll'>
                <section className='workspace-sidebar__section'>
                    <SectionHeader
                        title='Canales'
                        icon='#'
                        addLabel='Agregar canal'
                        onAdd={canCreateChannels ? handleOpenCreateChannelModal : undefined}
                    />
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
                                onSelect={setSelectedChannelId}
                            />
                        ))}
                    </ul>
                </section>

                <section className='workspace-sidebar__section'>
                    <SectionHeader
                        title='Miembros'
                        icon='@'
                        addLabel='Agregar miembro'
                        onAdd={canInviteMembers ? handleOpenInviteMemberModal : undefined}
                    />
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
                    </ul>
                </section>
            </div>

            {showCreateChannelModal
            &&
            <CreateChannelModal onClose={handleCloseCreateChannelModal} />}

            {showInviteMemberModal
            &&
            <InviteMemberModal onClose={handleCloseInviteMemberModal} />}
        </aside>
    )
}
