import { useState } from 'react'
import { Dialog } from '../../../components/overlay/Dialog'
import { TextField } from '../../../components/form/TextField'
import { Select } from '../../../components/form/Select'
import { Button } from '../../../components/form/Button'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { setNewDialogOpen } from '../ticketsSlice'
import { createTicket } from '../../../api/ticketsApi'
import { TicketPriority, priorityNumberMap } from '../../../types/tickets'
import { refreshBus } from '../../../services/refreshBus'

export default function NewTicketDialog() {
  const dispatch = useAppDispatch()
  const isOpen = useAppSelector((s) => s.ticketsUi.isNewDialogOpen)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<string>(TicketPriority.Low)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit() {
    if (!title.trim() || !description.trim()) {
      setError('Please fill in all fields')
      return
    }
    setSaving(true)
    setError(null)
    try {
      await createTicket({ title, description, priority: priorityNumberMap[priority as TicketPriority] })
      dispatch(setNewDialogOpen(false))
      setTitle('')
      setDescription('')
      setPriority(TicketPriority.Low)
      refreshBus.emit('tickets:refresh')
    } catch (e: any) {
      setError(e.message ?? 'Failed to create ticket')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog title="New Ticket" isOpen={isOpen} onClose={() => dispatch(setNewDialogOpen(false))}>
      <div style={{ display: 'grid', gap: 8 }}>
        <TextField id="title" label="Title" value={title} onChange={(v) => setTitle(v)} required />
        <div aria-live="polite">Status: Open (auto)</div>
        <TextField
          id="description"
          label="Description"
          value={description}
          onChange={(v) => setDescription(v)}
          required
        />
        <Select
          id="priority"
          label="Priority"
          value={priority}
          onChange={(v) => setPriority(v)}
          options={Object.values(TicketPriority).map((p) => ({ value: p, label: p }))}
        />
        {error && <div role="alert">{error}</div>}
        <div style={{ display: 'flex', gap: 8 }}>
          <Button label={saving ? 'Saving...' : 'Create'} onClick={() => onSubmit()} disabled={saving} />
          <Button label="Cancel" onClick={() => dispatch(setNewDialogOpen(false))} />
        </div>
      </div>
    </Dialog>
  )
}


