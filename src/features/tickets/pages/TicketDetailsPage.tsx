import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getTicketById, assignAgent, updateStatus } from '../../../api/ticketsApi'
import type { Ticket } from '../../../types/tickets'
import { TicketPriority, TicketStatusLabel, priorityLabelMap, statusLabelMap, statusNumberMap } from '../../../types/tickets'
import { Loader } from '../../../components/feedback/Loader'
import { ErrorMessage } from '../../../components/feedback/ErrorMessage'
import { Select } from '../../../components/form/Select'
import { Button } from '../../../components/form/Button'
import { refreshBus } from '../../../services/refreshBus'
import { getAgents } from '../../../api/agentsApi'
import type { Agent } from '../../../types/tickets'

export default function TicketDetailsPage() {
  const params = useParams()
  const navigate = useNavigate()
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [agents, setAgents] = useState<Agent[]>([])
  const [selectedAgentId, setSelectedAgentId] = useState<string>('')

  async function load() {
    if (!params.id) return
    setLoading(true)
    setError(null)
    try {
      const data = await getTicketById(params.id)
      setTicket(data)
    } catch (e: any) {
      setError(e.message ?? 'Failed to load ticket')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [params.id])

  useEffect(() => {
    const off = refreshBus.on('ticket:refresh', (id) => {
      if (id === params.id) load()
    })
    return () => off()
  }, [params.id])

  useEffect(() => {
    async function loadAgents() {
      try {
        const list = await getAgents()
        setAgents(list as unknown as Agent[])
        if (list && (list as any[]).length > 0) {
          setSelectedAgentId((list as any[])[0].id)
        }
      } catch {
        // ignore silently for now
      }
    }
    loadAgents()
  }, [])

  async function onChangeStatus(value: string) {
    if (!params.id) return
    const num = statusNumberMap[value as unknown as TicketStatusLabel]
    await updateStatus(params.id, { status: num })
    await load()
  }

  async function onAssign() {
    if (!params.id) return
    if (!selectedAgentId) return
    await assignAgent(params.id, { agentId: selectedAgentId })
    refreshBus.emit('tickets:refresh')
    navigate('/tickets')
  }

  if (loading) return <Loader label="Loading ticket" />
  if (error) return <ErrorMessage message={error} />
  if (!ticket) return null

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <h2>{ticket.title}</h2>
      <div>{ticket.description}</div>
      <div>
        <strong>Priority:</strong> {priorityLabelMap[ticket.priority] as TicketPriority}
      </div>
      <div>
        <Select
          id="status"
          label="Status"
          value={statusLabelMap[ticket.status] as TicketStatusLabel}
          onChange={(v) => onChangeStatus(v)}
          options={Object.values(TicketStatusLabel).map((s) => ({ value: s, label: s }))}
        />
      </div>
      <div>
        <Select
          id="agent"
          label="Assign to"
          value={selectedAgentId}
          onChange={(v) => setSelectedAgentId(v)}
          options={agents.map((a) => ({ value: String(a.id), label: a.name }))}
        />
      </div>
      <div>
        <Button label="Assign agent" onClick={() => onAssign()} />
      </div>
    </div>
  )
}


