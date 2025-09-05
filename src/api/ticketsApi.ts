import api from './client'
import type { Paged } from '../types/common'
import type { AssignAgentRequest, CreateTicketRequest, Ticket } from '../types/tickets'
import type { TicketPriority } from '../types/tickets'

export async function getTickets(params: {
  status?: number
  priority?: TicketPriority | number
  page?: number
  pageSize?: number
}) {
  const response = await api.get<Paged<Ticket>>('/api/tickets', { params })
  return response.data
}

export async function getTicketById(id: string) {
  const response = await api.get<Ticket>(`/api/tickets/${id}`)
  return response.data
}

export async function createTicket(body: CreateTicketRequest) {
  const response = await api.post<Ticket>('/api/tickets', body)
  return response.data
}

export async function updateStatus(id: string, body: { status: number }) {
  const response = await api.patch<Ticket>(`/api/tickets/${id}/status`, body)
  return response.data
}

export async function assignAgent(id: string, body: AssignAgentRequest) {
  const response = await api.patch<Ticket>(`/api/tickets/${id}/assign`, body)
  return response.data
}


