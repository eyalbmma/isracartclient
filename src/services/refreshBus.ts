type EventName = 'tickets:refresh' | 'ticket:refresh'

type Handler = (payload?: unknown) => void

class RefreshBus {
  private handlers = new Map<EventName, Set<Handler>>()

  on(event: EventName, handler: Handler) {
    const set = this.handlers.get(event) ?? new Set<Handler>()
    set.add(handler)
    this.handlers.set(event, set)
    return () => this.off(event, handler)
  }

  off(event: EventName, handler: Handler) {
    this.handlers.get(event)?.delete(handler)
  }

  emit(event: EventName, payload?: unknown) {
    this.handlers.get(event)?.forEach((h) => h(payload))
  }
}

export const refreshBus = new RefreshBus()


