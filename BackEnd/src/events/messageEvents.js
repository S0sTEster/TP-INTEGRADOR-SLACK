import { EventEmitter } from 'node:events'

const message_events = new EventEmitter()

message_events.setMaxListeners(0)

export function emitMessageCreated(payload) {
    message_events.emit('message_created', payload)
}

export function subscribeToMessageCreated(listener) {
    message_events.on('message_created', listener)

    return () => message_events.off('message_created', listener)
}
