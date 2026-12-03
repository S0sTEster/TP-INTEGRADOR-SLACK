import { useCallback, useEffect, useState } from 'react'
import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import { getChannelMessages, sendChannelMessage } from '../../services/channelService'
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

// Cada cuanto se vuelve a pedir la lista de mensajes.
const POLLING_INTERVAL_MS = 4000

// Estado inicial: todavia no se cargo ningun canal.
const EMPTY_MESSAGES_STATE = {
    channel_id: null,
    messages: [],
    error: null
}


export default function ChannelChat() {
    const {
        workspace_id,
        channelsResponse,
        selected_channel_id
    } = useWorkspaceContext()

    const channels = channelsResponse?.data?.channels || []
    const selected_channel = channels.find(
        (channel) => channel.channel_id === selected_channel_id
    )

    // Guardamos los mensajes junto al canal al que pertenecen. Asi, al cambiar
    // de canal, los mensajes del canal anterior no se muestran mientras
    // llega la respuesta del nuevo.
    const [messages_state, setMessagesState] = useState(EMPTY_MESSAGES_STATE)

    const [sending, setSending] = useState(false)

    const messages_ready = messages_state.channel_id === selected_channel_id
    const visible_messages = messages_ready ? messages_state.messages : []
    const visible_error = messages_ready ? messages_state.error : null
    const messages_loading = Boolean(selected_channel_id) && !messages_ready && !visible_error

    const load_messages = useCallback(
        async () => {
            if (!workspace_id || !selected_channel_id) {
                return
            }

            try {
                const response_body = await getChannelMessages(workspace_id, selected_channel_id)

                setMessagesState(
                    {
                        channel_id: selected_channel_id,
                        messages: response_body.data.messages,
                        error: null
                    }
                )
            }
            catch (error) {
                // Si falla un refresco, mantenemos los mensajes que ya teniamos.
                setMessagesState(
                    (previous_state) => (
                        previous_state.channel_id === selected_channel_id
                        ? { ...previous_state, error: error.message }
                        : {
                            channel_id: selected_channel_id,
                            messages: [],
                            error: error.message
                        }
                    )
                )
            }
        },
        [workspace_id, selected_channel_id]
    )

    // Carga inicial del historial + polling cada 4s (solo si la pestana es visible).
    useEffect(
        () => {
            if (!selected_channel_id) {
                return
            }

            load_messages()

            const interval_id = setInterval(
                () => {
                    if (document.visibilityState === 'visible') {
                        load_messages()
                    }
                },
                POLLING_INTERVAL_MS
            )

            return () => clearInterval(interval_id)
        },
        [selected_channel_id, load_messages]
    )

    async function handleSendMessage(contenido) {
        if (!selected_channel_id || sending) {
            return
        }

        setSending(true)

        try {
            const response_body = await sendChannelMessage(
                workspace_id,
                selected_channel_id,
                contenido
            )

            // El propio mensaje aparece al instante, sin esperar el polling.
            setMessagesState(
                (previous_state) => (
                    previous_state.channel_id === selected_channel_id
                    ? {
                        ...previous_state,
                        messages: [
                            ...previous_state.messages,
                            response_body.data.message_created
                        ],
                        error: null
                    }
                    : previous_state
                )
            )
        }
        catch (error) {
            setMessagesState(
                (previous_state) => (
                    previous_state.channel_id === selected_channel_id
                    ? { ...previous_state, error: error.message }
                    : previous_state
                )
            )
        }
        finally {
            setSending(false)
        }
    }

    // Sin canal seleccionado: pantalla inicial del area principal.
    if (!selected_channel) {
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
                            {selected_channel.channel_name}
                        </h2>
                    </div>

                    <div className='channel-chat__header-actions'>
                        <button
                            className='channel-chat__header-action channel-chat__header-action--labeled'
                            type='button'
                            title='Invitar a compañeros de equipo'
                        >
                            <UserPlusIcon width={16} height={16} />
                            <span>Invitar a compañeros de equipo</span>
                        </button>

                        <button
                            className='channel-chat__header-action channel-chat__header-action--labeled'
                            type='button'
                            title='Junta'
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

            {visible_error
            &&
            <p className='channel-chat__error'>
                Error: {visible_error}
            </p>}

            <MessageList
                channel={selected_channel}
                messages={visible_messages}
                loading={messages_loading}
            />

            <MessageComposer
                channel_name={selected_channel.channel_name}
                disabled={sending}
                onSendMessage={handleSendMessage}
            />
        </div>
    )
}
