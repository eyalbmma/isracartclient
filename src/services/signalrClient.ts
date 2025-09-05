import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr'

type TicketEvents = {
  ticketCreated: (id: string) => void
  ticketUpdated: (id: string) => void
  ticketAssigned: (id: string) => void
}

export class TicketsHubClient {
  private connection: HubConnection | null = null

  async start(on: TicketEvents, accessToken?: string) {
    if (this.connection) return
    const hubUrl = (import.meta.env.VITE_HUB_URL as string) ?? ''
    this.connection = new HubConnectionBuilder()
      .withUrl(hubUrl, accessToken ? { accessTokenFactory: () => accessToken } : undefined)
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Information)
      .build()

    // Server sends PascalCase names per provided controller snippet (TicketCreated)
    this.connection.on('TicketCreated', on.ticketCreated)
    this.connection.on('TicketUpdated', on.ticketUpdated)
    this.connection.on('TicketAssigned', on.ticketAssigned)

    await this.connection.start()
  }

  async stop() {
    if (this.connection) {
      await this.connection.stop()
      this.connection = null
    }
  }
}

export const ticketsHubClient = new TicketsHubClient()


