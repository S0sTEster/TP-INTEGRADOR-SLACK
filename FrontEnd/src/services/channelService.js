import { apiRequest, buildApiUrl } from './httpClient'
import { getAuthToken } from './session.service'


export async function getWorkspaceChannels(workspace_id) {
    return apiRequest(
        '/api/workspaces/' + workspace_id + '/channels',
        { authenticated: true }
    )
}


export async function createChannel(workspace_id, name, description) {
    return apiRequest(
        '/api/workspaces/' + workspace_id + '/channels',
        {
            method: 'POST',
            body: { name, description },
            authenticated: true
        }
    )
}


export async function getChannelMessages(workspace_id, channel_id) {
    return apiRequest(
        '/api/workspaces/' + workspace_id + '/channels/' + channel_id + '/messages',
        { authenticated: true }
    )
}


export async function sendChannelMessage(workspace_id, channel_id, contenido) {
    return apiRequest(
        '/api/workspaces/' + workspace_id + '/channels/' + channel_id + '/messages',
        {
            method: 'POST',
            body: { contenido },
            authenticated: true
        }
    )
}


export function subscribeToChannelMessages(workspace_id, channel_id, { onMessage, onError }) {
    const stream_url = buildApiUrl(
        '/api/workspaces/' + workspace_id + '/channels/' + channel_id + '/messages/stream'
        + '?auth_token=' + encodeURIComponent(getAuthToken())
    )

    const event_source = new EventSource(stream_url)

    event_source.onmessage = (event) => {
        try {
            onMessage(JSON.parse(event.data))
        }
        catch (error) {
            console.error('[SSE]: mensaje con formato invalido', error)
        }
    }

    event_source.onerror = () => {
        if (event_source.readyState === EventSource.CLOSED) {
            onError('Se perdio la conexion en vivo del canal')
        }
    }

    return () => event_source.close()
}