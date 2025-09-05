import { useEffect, useMemo, useState } from 'react'
import { Select } from '../../../components/form/Select'
import { Button } from '../../../components/form/Button'
import { Loader } from '../../../components/feedback/Loader'
import { ErrorMessage } from '../../../components/feedback/ErrorMessage'
import { getTickets } from '../../../api/ticketsApi'
import type { Ticket } from '../../../types/tickets'
import { TicketPriority, TicketStatusLabel, priorityLabelMap, statusNumberMap, statusLabelMap, priorityNumberMap } from '../../../types/tickets'
import { refreshBus } from '../../../services/refreshBus'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { setPriorityFilter, setStatusFilter } from '../../tickets/ticketsSlice'
import { useNavigate } from 'react-router-dom'

export default function TicketsPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const filters = useAppSelector((s) => s.ticketsUi)
  const [items, setItems] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const statusOptions = useMemo(
    () => [
      { value: 'All', label: 'All' },
      ...Object.values(TicketStatusLabel).map((s) => ({ value: s, label: s })),
    ],
    [],
  )
  const priorityOptions = useMemo(
    () => [{ value: 'All', label: 'All' }, ...Object.values(TicketPriority).map((p) => ({ value: p, label: p }))],
    [],
  )

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await getTickets({
        status:
          filters.statusFilter === 'All'
            ? undefined
            : statusNumberMap[filters.statusFilter as unknown as TicketStatusLabel],
        priority:
          filters.priorityFilter === 'All'
            ? undefined
            : priorityNumberMap[filters.priorityFilter as TicketPriority],
        page: 1,
        pageSize: 20,
      })
      setItems(data.items)
    } catch (e: any) {
      setError(e.message ?? 'Failed to load tickets')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [filters.statusFilter, filters.priorityFilter])

  useEffect(() => {
    const off = refreshBus.on('tickets:refresh', () => load())
    return () => off()
  }, [])

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'end' }}>
        <Select
          id="status"
          label="Status"
          value={String(filters.statusFilter)}
          onChange={(v) => dispatch(setStatusFilter(v as any))}
          options={statusOptions}
        />
        <Select
          id="priority"
          label="Priority"
          value={String(filters.priorityFilter)}
          onChange={(v) => dispatch(setPriorityFilter(v as any))}
          options={priorityOptions}
        />
        <Button label="New Ticket" onClick={() => navigate('/tickets/new')} />
      </div>

      {loading && <Loader label="Loading tickets" />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <ul>
          {items.map((t) => (
            <li key={t.id}>
              <a href={`/tickets/${t.id}`}>{t.title}</a> – {statusLabelMap[t.status]} – {priorityLabelMap[t.priority]} – {t.agent?.name ?? 'Unassigned'}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}


