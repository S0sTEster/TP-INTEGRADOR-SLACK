import useWorkspaceContext from '../../contexts/useWorkspaceContext'
import useChannelMessages from '../../hooks/useChannelMessages'
import ChannelChatView from './ChannelChatView'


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

    const {
        messages,
        error,
        loading,
        sending,
        sendMessage
    } = useChannelMessages(workspace_id, selected_channel_id)

    return (
        <ChannelChatView
            channel={selected_channel}
            messages={messages}
            messages_loading={loading}
            error={error}
            sending={sending}
            onSendMessage={sendMessage}
        />
    )
}