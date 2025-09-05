import api from './client'
import type { Agent } from '../types/tickets'

export async function getAgents() {
  const res = await api.get<Agent[]>('/api/Agents')
  return res.data
}


