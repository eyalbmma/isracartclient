import reducer, { setPriorityFilter, setStatusFilter, setNewDialogOpen } from './ticketsSlice'

describe('ticketsSlice', () => {
  it('should handle initial state', () => {
    const state = reducer(undefined, { type: 'init' })
    expect(state).toEqual({ statusFilter: 'All', priorityFilter: 'All', isNewDialogOpen: false })
  })

  it('should set filters and dialog', () => {
    let state = reducer(undefined, setStatusFilter('Open' as any))
    expect(state.statusFilter).toBe('Open')
    state = reducer(state, setPriorityFilter('High' as any))
    expect(state.priorityFilter).toBe('High')
    state = reducer(state, setNewDialogOpen(true))
    expect(state.isNewDialogOpen).toBe(true)
  })
})


