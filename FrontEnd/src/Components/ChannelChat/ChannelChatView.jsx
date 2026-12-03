import MessageList from './MessageList'
import MessageComposer from './MessageComposer'
import {
    StarIcon,
    UserPlusIcon,
    HeadphonesIcon,
    BellIcon,
    SearchIcon,
    KebabIcon,
    ChatBubbleIcon,
    CanvasIcon,
    ChevronDownIcon
} from './icons'
import './ChannelChat.css'


export default function ChannelChatView({
    channel,
    messages,
    messages_loading,
    error,
    sending,
    onSendMessage
}) {
    if (!channel) {
        return (
            <div className='channel-chat channel-chat--empty'>
                <div className='channel-chat__empty-card'>
                    <span className='channel-chat__empty-emoji' aria-hidden='true'>
                        💬
                    </span>
                    <h2 className='channel-chat__empty-title'>
                        Seleccioná un canal
                    </h2>
                    <p className='channel-chat__empty-text'>
                        Elegí un canal de la lista de la izquierda para ver sus
                        mensajes y conversar con tu equipo.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className='channel-chat'>
            <header className='channel-chat__header'>
                <div className='channel-chat__header-top'>
                    <div className='channel-chat__header-left'>
                        <button
                            className='channel-chat__icon-button'
                            type='button'
                            title='Agregar a favoritos'
                            aria-label='Agregar a favoritos'
                        >
                            <StarIcon width={18} height={18} />
                        </button>
                        <h2 className='channel-chat__header-name'>
                            <span className='channel-chat__header-hash' aria-hidden='true'>
                                #
                            </span>
                            {channel.channel_name}
                        </h2>
                    </div>

                    <div className='channel-chat__header-actions'>
                        <button
                            className='channel-chat__header-action channel-chat__header-action--labeled'
                            type='button'
                            title='Invitar a compañeros de equipo'
                            aria-label='Invitar a compañeros de equipo'
                        >
                            <UserPlusIcon width={16} height={16} />
                            <span>Invitar a compañeros de equipo</span>
                        </button>

                        <button
                            className='channel-chat__header-action channel-chat__header-action--labeled'
                            type='button'
                            title='Junta'
                            aria-label='Junta'
                        >
                            <HeadphonesIcon width={16} height={16} />
                            <span>Junta</span>
                            <ChevronDownIcon width={12} height={12} />
                        </button>

                        <button
                            className='channel-chat__icon-button'
                            type='button'
                            title='Notificaciones'
                            aria-label='Notificaciones'
                        >
                            <BellIcon width={18} height={18} />
                        </button>

                        <button
                            className='channel-chat__icon-button'
                            type='button'
                            title='Buscar en el canal'
                            aria-label='Buscar en el canal'
                        >
                            <SearchIcon width={18} height={18} />
                        </button>

                        <button
                            className='channel-chat__icon-button'
                            type='button'
                            title='Mas acciones'
                            aria-label='Mas acciones'
                        >
                            <KebabIcon width={18} height={18} />
                        </button>
                    </div>
                </div>

                <nav className='channel-chat__tabs'>
                    <button className='channel-chat__tab channel-chat__tab--active' type='button'>
                        <ChatBubbleIcon width={15} height={15} />
                        <span>Mensajes</span>
                    </button>
                    <button className='channel-chat__tab' type='button'>
                        <CanvasIcon width={15} height={15} />
                        <span>Agregar canvas</span>
                    </button>
                    <button
                        className='channel-chat__tab channel-chat__tab--add'
                        type='button'
                        title='Agregar una pestana'
                        aria-label='Agregar una pestana'
                    >
                        +
                    </button>
                </nav>
            </header>

            {error
            &&
            <p className='channel-chat__error'>
                Error: {error}
            </p>}

            <MessageList
                channel={channel}
                messages={messages}
                loading={messages_loading}
            />

            <MessageComposer
                channel_name={channel.channel_name}
                disabled={sending}
                onSendMessage={onSendMessage}
            />
        </div>
    )
}