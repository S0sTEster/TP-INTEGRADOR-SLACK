import { useCallback, useEffect, useState } from 'react'
import {
    getChannelMessages,
    sendChannelMessage,
    subscribeToChannelMessages
} from '../services/channelService'

const EMPTY_MESSAGES_STATE = {
    channel_id: null,
    messages: [],
    error: null
}


function useChannelMessages(workspace_id, selected_channel_id) {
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

    const append_message = useCallback(
        (channel_id, message) => {
            setMessagesState(
                (previous_state) => {
                    if (previous_state.channel_id !== channel_id) {
                        return previous_state
                    }

                    if (
                        previous_state.messages.some(
                            (existing_message) => existing_message.message_id === message.message_id
                        )
                    ) {
                        return previous_state
                    }

                    return {
                        ...previous_state,
                        messages: [...previous_state.messages, message],
                        error: null
                    }
                }
            )
        },
        []
    )

    useEffect(
        () => {
            if (!selected_channel_id) {
                return
            }

            load_messages()
        },
        [selected_channel_id, load_messages]
    )

    useEffect(
        () => {
            if (!workspace_id || !selected_channel_id) {
                return
            }

            const unsubscribe = subscribeToChannelMessages(
                workspace_id,
                selected_channel_id,
                {
                    onMessage: (message) => {
                        append_message(selected_channel_id, message)
                    },
                    onError: (error_message) => {
                        setMessagesState(
                            (previous_state) => (
                                previous_state.channel_id === selected_channel_id
                                ? { ...previous_state, error: error_message }
                                : previous_state
                            )
                        )
                    }
                }
            )

            return unsubscribe
        },
        [workspace_id, selected_channel_id, append_message]
    )

    const sendMessage = useCallback(
        async (contenido) => {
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

                append_message(selected_channel_id, response_body.data.message_created)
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
        },
        [workspace_id, selected_channel_id, sending, append_message]
    )

    return {
        messages: visible_messages,
        error: visible_error,
        loading: messages_loading,
        sending,
        sendMessage
    }
}

export default useChannelMessages