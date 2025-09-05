export enum TicketPriority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critical = 'Critical',
}

// Server uses numeric enums for status/priority. We expose label helpers.
export enum TicketStatusLabel {
  Open = 'Open',
  InProgress = 'InProgress',
  Resolved = 'Resolved',
}

// Back-compat alias for spec naming
export type TicketStatus = TicketStatusLabel

export type Agent = {
  id: string
  name: string
}

export type Ticket = {
  id: string
  title: string
  description: string
  priority: number
  status: number
  agent?: Agent | null
  createdAt: string
  updatedAt: string
}

export type CreateTicketRequest = {
  title: string
  description: string
  priority: number
}

export type UpdateStatusRequest = {
  status: number
}

export type AssignAgentRequest = {
  agentId: string
}

export const priorityNumberMap: Record<TicketPriority, number> = {
  [TicketPriority.Low]: 1,
  [TicketPriority.Medium]: 2,
  [TicketPriority.High]: 3,
  [TicketPriority.Critical]: 4,
}

export const priorityLabelMap: Record<number, TicketPriority> = {
  1: TicketPriority.Low,
  2: TicketPriority.Medium,
  3: TicketPriority.High,
  4: TicketPriority.Critical,
}

export const statusNumberMap: Record<TicketStatusLabel, number> = {
  [TicketStatusLabel.Open]: 0,
  [TicketStatusLabel.InProgress]: 1,
  [TicketStatusLabel.Resolved]: 2,
}

export const statusLabelMap: Record<number, TicketStatusLabel> = {
  0: TicketStatusLabel.Open,
  1: TicketStatusLabel.InProgress,
  2: TicketStatusLabel.Resolved,
}



