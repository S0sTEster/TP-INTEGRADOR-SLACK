import { useEffect, useRef, useState } from 'react'
import {
    LinkIcon,
    ListOrderedIcon,
    ListUnorderedIcon,
    QuoteIcon,
    CodeIcon,
    CodeBlockIcon,
    SmileIcon,
    VideoIcon,
    MicIcon,
    SendIcon,
    ChevronDownIcon
} from './icons'


// Boton de icono de la barra de herramientas (decorativo, como en Slack).
function ToolButton({ title, children }) {
    return (
        <button
            className='channel-chat__tool'
            type='button'
            title={title}
            aria-label={title}
            tabIndex={-1}
        >
            {children}
        </button>
    )
}


// Separador vertical entre grupos de iconos de la barra.
function ToolDivider() {
    return <span className='channel-chat__tool-divider' aria-hidden='true' />
}


export default function MessageComposer({ channel_name, disabled, onSendMessage }) {
    const [contenido, setContenido] = useState('')
    const textarea_ref = useRef(null)

    const can_send = !disabled && contenido.trim().length > 0

    // El textarea crece con el contenido hasta el maximo del CSS (150px);
    // pasado ese limite, aparece el scroll interno como en Slack.
    function resize_textarea() {
        const textarea = textarea_ref.current

        if (!textarea) {
            return
        }

        textarea.style.height = 'auto'
        textarea.style.height = textarea.scrollHeight + 'px'
    }

    useEffect(
        () => {
            resize_textarea()
        },
        [contenido]
    )

    async function handle_send() {
        if (!can_send) {
            return
        }

        await onSendMessage(contenido)
        setContenido('')
    }

    function handle_key_down(event) {
        // Enter envia el mensaje; Shift+Enter hace salto de linea.
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            handle_send()
        }
    }

    return (
        <div className='channel-chat__composer'>
            <div className='channel-chat__composer-box'>
                <div className='channel-chat__composer-toolbar' aria-hidden='true'>
                    <ToolButton title='Negrita'>
                        <span className='channel-chat__tool-text channel-chat__tool-text--bold'>B</span>
                    </ToolButton>
                    <ToolButton title='Cursiva'>
                        <span className='channel-chat__tool-text channel-chat__tool-text--italic'>I</span>
                    </ToolButton>
                    <ToolButton title='Subrayado'>
                        <span className='channel-chat__tool-text channel-chat__tool-text--underline'>U</span>
                    </ToolButton>
                    <ToolButton title='Tachado'>
                        <span className='channel-chat__tool-text channel-chat__tool-text--strike'>S</span>
                    </ToolButton>
                    <ToolButton title='Parrafo'>
                        <span className='channel-chat__tool-text'>¶</span>
                    </ToolButton>

                    <ToolDivider />

                    <ToolButton title='Insertar enlace'>
                        <LinkIcon width={15} height={15} />
                    </ToolButton>
                    <ToolButton title='Lista ordenada'>
                        <ListOrderedIcon width={15} height={15} />
                    </ToolButton>
                    <ToolButton title='Lista sin orden'>
                        <ListUnorderedIcon width={15} height={15} />
                    </ToolButton>

                    <ToolDivider />

                    <ToolButton title='Cita'>
                        <QuoteIcon width={15} height={15} />
                    </ToolButton>
                    <ToolButton title='Codigo'>
                        <CodeIcon width={15} height={15} />
                    </ToolButton>
                    <ToolButton title='Bloque de codigo'>
                        <CodeBlockIcon width={15} height={15} />
                    </ToolButton>
                </div>

                <textarea
                    className='channel-chat__composer-input'
                    ref={textarea_ref}
                    value={contenido}
                    placeholder={'Enviar un mensaje a #' + channel_name}
                    rows={1}
                    disabled={disabled}
                    onChange={(event) => setContenido(event.target.value)}
                    onKeyDown={handle_key_down}
                />

                <div className='channel-chat__composer-bottom'>
                    <div className='channel-chat__composer-tools' aria-hidden='true'>
                        <ToolButton title='Adjuntar archivo'>
                            <span className='channel-chat__tool-text channel-chat__tool-text--plus'>+</span>
                        </ToolButton>
                        <ToolButton title='Formato de texto'>
                            <span className='channel-chat__tool-text channel-chat__tool-text--small'>Aa</span>
                        </ToolButton>
                        <ToolButton title='Emoji'>
                            <SmileIcon width={15} height={15} />
                        </ToolButton>
                        <ToolButton title='Mencionar a alguien'>
                            <span className='channel-chat__tool-text channel-chat__tool-text--small'>@</span>
                        </ToolButton>

                        <ToolDivider />

                        <ToolButton title='Iniciar una junta'>
                            <VideoIcon width={15} height={15} />
                        </ToolButton>
                        <ToolButton title='Grabar un clip de voz'>
                            <MicIcon width={15} height={15} />
                        </ToolButton>

                        <ToolDivider />

                        <ToolButton title='Comando'>
                            <span className='channel-chat__tool-text channel-chat__tool-text--boxed'>/</span>
                        </ToolButton>
                    </div>

                    <div className='channel-chat__composer-send'>
                        <button
                            className='channel-chat__send'
                            type='button'
                            disabled={!can_send}
                            aria-label='Enviar mensaje'
                            title='Enviar mensaje'
                            onClick={handle_send}
                        >
                            <SendIcon width={17} height={17} />
                        </button>
                        <button
                            className='channel-chat__icon-button channel-chat__send-more'
                            type='button'
                            title='Programar para mas tarde'
                            aria-label='Programar para mas tarde'
                            tabIndex={-1}
                        >
                            <ChevronDownIcon width={14} height={14} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
