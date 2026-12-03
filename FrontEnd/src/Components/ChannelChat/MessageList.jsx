import { useEffect, useRef, useState } from 'react'
import { get_member_color } from '../../utils/memberColor.util'
import { ChevronDownIcon } from './icons'


function format_message_time(date) {
    return new Date(date).toLocaleTimeString(
        'es-AR',
        { hour: 'numeric', minute: '2-digit' }
    )
}


function get_day_key(date) {
    const parsed_date = new Date(date)
    return `${parsed_date.getFullYear()}-${parsed_date.getMonth()}-${parsed_date.getDate()}`
}


// Devuelve la etiqueta del divider de fecha ("Hoy", "Ayer" o la fecha).
function get_day_label(date) {
    const message_date = new Date(date)
    message_date.setHours(0, 0, 0, 0)

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const day_in_ms = 24 * 60 * 60 * 1000
    const difference_in_days = Math.round((today - message_date) / day_in_ms)

    if (difference_in_days === 0) {
        return 'Hoy'
    }

    if (difference_in_days === 1) {
        return 'Ayer'
    }

    return message_date.toLocaleDateString(
        'es-AR',
        { weekday: 'long', day: 'numeric', month: 'long' }
    )
}


function MessageAvatar({ author_name }) {
    return (
        <span
            className='channel-message__avatar'
            style={{ backgroundColor: get_member_color(author_name) }}
            aria-hidden='true'
        >
            {author_name.charAt(0).toUpperCase()}
        </span>
    )
}


function MessageRow({ message }) {
    return (
        <li
            className={
                'channel-message'
                + (message.es_propio ? ' channel-message--own' : '')
            }
        >
            <MessageAvatar author_name={message.nombre_autor} />
            <div className='channel-message__body'>
                <div className='channel-message__meta'>
                    <span className='channel-message__author'>
                        {message.nombre_autor}
                    </span>
                    <span className='channel-message__time'>
                        {format_message_time(message.fecha_creacion)}
                    </span>
                </div>
                <p className='channel-message__content'>
                    {message.contenido}
                </p>
            </div>
        </li>
    )
}


// Encabezado de bienvenida del canal, con tarjetas decorativas como en Slack.
// Cada tarjeta se puede cerrar con la X de su esquina superior izquierda.
function WelcomeHeader({ channel }) {
    // Tarjetas cerradas por el usuario: dejan de mostrarse.
    const [hidden_cards, set_hidden_cards] = useState({})

    function close_card(card_id) {
        set_hidden_cards(
            (previous_state) => ({ ...previous_state, [card_id]: true })
        )
    }

    const show_gif_card = !hidden_cards.gif
    const show_invite_card = !hidden_cards.invite

    return (
        <div className='channel-chat__welcome'>
            <h3 className='channel-chat__welcome-title'>
                <span className='channel-chat__welcome-emoji' aria-hidden='true'>
                    👋
                </span>
                Conversa en #{channel.channel_name}
            </h3>
            <p className='channel-chat__welcome-text'>
                {channel.channel_description
                || 'Este canal es para todo el equipo. Conoce mejor a tus compañeros y compartí lo que quieras.'}
            </p>

            {(show_gif_card || show_invite_card)
            &&
            <div className='channel-chat__welcome-cards'>
                {show_gif_card
                &&
                <div className='channel-chat__card channel-chat__card--gif'>
                    <button
                        className='channel-chat__card-close'
                        type='button'
                        title='Cerrar'
                        aria-label='Cerrar tarjeta'
                        onClick={() => close_card('gif')}
                    >
                        ×
                    </button>
                    <span className='channel-chat__card-title'>
                        Enviar un GIF
                    </span>
                    <div className='channel-chat__card-illustration' aria-hidden='true'>
                        <div className='channel-chat__gif-panel'>
                            <div className='channel-chat__gif-search' />
                            <div className='channel-chat__gif-grid'>
                                <span>😄</span>
                                <span>🎉</span>
                                <span>🐱</span>
                                <span>🚀</span>
                                <span>🍕</span>
                                <span>⚽</span>
                                <span>🎸</span>
                                <span>🌈</span>
                            </div>
                        </div>
                    </div>
                </div>}

                {show_invite_card
                &&
                <div className='channel-chat__card channel-chat__card--invite'>
                    <button
                        className='channel-chat__card-close'
                        type='button'
                        title='Cerrar'
                        aria-label='Cerrar tarjeta'
                        onClick={() => close_card('invite')}
                    >
                        ×
                    </button>
                    <span className='channel-chat__card-title'>
                        Invitar a compañeros de equipo
                    </span>
                    <div className='channel-chat__card-illustration' aria-hidden='true'>
                        <span className='channel-chat__invite-avatar channel-chat__invite-avatar--1'>
                            👩🏽
                        </span>
                        <span className='channel-chat__invite-avatar channel-chat__invite-avatar--2'>
                            👨🏾
                        </span>
                        <span className='channel-chat__invite-avatar channel-chat__invite-avatar--3'>
                            👩🏻‍🦰
                        </span>
                    </div>
                </div>}
            </div>}
        </div>
    )
}


// Divider de fecha: linea a lo ancho con una pastilla centrada ("Hoy", "Ayer"...).
function DayDivider({ date }) {
    return (
        <li className='channel-chat__day-divider' role='presentation'>
            <span className='channel-chat__day-pill'>
                {get_day_label(date)}
                <ChevronDownIcon width={12} height={12} />
            </span>
        </li>
    )
}


export default function MessageList({ channel, messages, loading }) {
    const container_ref = useRef(null)
    const bottom_ref = useRef(null)

    // Id del ultimo mensaje: cambia solo cuando llega un mensaje nuevo.
    const last_message_id = messages.length > 0
        ? messages[messages.length - 1].message_id
        : null

    // Valores del render anterior, para saber que cambio.
    const previous_values_ref = useRef({ channel_id: null, last_message_id: null })

    useEffect(
        () => {
            const previous_values = previous_values_ref.current
            previous_values_ref.current = { channel_id: channel?.channel_id, last_message_id }

            // Canal nuevo (o primera carga): siempre va al final del historial.
            if (previous_values.channel_id !== channel?.channel_id) {
                bottom_ref.current?.scrollIntoView({ block: 'end' })
                return
            }

            // Mensaje nuevo: baja solo si el usuario esta cerca del final,
            // para no arrastrarlo mientras lee el historial.
            if (previous_values.last_message_id === last_message_id) {
                return
            }

            const container = container_ref.current
            if (!container) {
                return
            }

            const distance_from_bottom =
                container.scrollHeight - container.scrollTop - container.clientHeight

            if (distance_from_bottom < 150) {
                bottom_ref.current?.scrollIntoView({ block: 'end' })
            }
        },
        [channel?.channel_id, last_message_id]
    )

    if (loading) {
        return (
            <div className='channel-chat__messages'>
                <p className='channel-chat__status'>Cargando mensajes...</p>
            </div>
        )
    }

    // Agrupamos los mensajes por dia para poner el divider de fecha.
    const rows = []
    let previous_day_key = null

    for (const message of messages) {
        const day_key = get_day_key(message.fecha_creacion)

        if (day_key !== previous_day_key) {
            rows.push(
                <DayDivider
                    key={'day-' + day_key}
                    date={message.fecha_creacion}
                />
            )
            previous_day_key = day_key
        }

        rows.push(
            <MessageRow
                key={message.message_id}
                message={message}
            />
        )
    }

    return (
        <div className='channel-chat__messages' ref={container_ref}>
            <WelcomeHeader channel={channel} />
            {messages.length > 0
            &&
            <ul className='channel-chat__message-list'>
                {rows}
            </ul>}
            <div ref={bottom_ref} />
        </div>
    )
}
