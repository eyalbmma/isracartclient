import { useState } from 'react'
import { TextField } from '../../../components/form/TextField'
import { Select } from '../../../components/form/Select'
import { Button } from '../../../components/form/Button'
import { TicketPriority, priorityNumberMap } from '../../../types/tickets'
import { createTicket } from '../../../api/ticketsApi'
import { useNavigate } from 'react-router-dom'
import { refreshBus } from '../../../services/refreshBus'

export default function NewTicketPage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<string>(TicketPriority.Low)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onCreate() {
    if (!title.trim() || !description.trim()) {
      setError('Please fill in all fields')
      return
    }
    setSaving(true)
    setError(null)
    try {
      await createTicket({ title, description, priority: priorityNumberMap[priority as TicketPriority] })
      refreshBus.emit('tickets:refresh')
      navigate('/tickets')
    } catch (e: any) {
      setError(e.message ?? 'Failed to create ticket')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <h2>New Ticket</h2>
      <TextField id="title" label="Title" value={title} onChange={(v) => setTitle(v)} required />
      <div aria-live="polite">Status: Open (auto)</div>
      <TextField id="description" label="Description" value={description} onChange={(v) => setDescription(v)} required />
      <Select
        id="priority"
        label="Priority"
        value={priority}
        onChange={(v) => setPriority(v)}
        options={Object.values(TicketPriority).map((p) => ({ value: p, label: p }))}
      />
      {error && <div role="alert">{error}</div>}
      <div style={{ display: 'flex', gap: 8 }}>
        <Button label={saving ? 'Saving…' : 'Create'} onClick={() => onCreate()} variant="primary" />
        <Button label="Cancel" onClick={() => navigate('/tickets')} />
      </div>
    </div>
  )
}


