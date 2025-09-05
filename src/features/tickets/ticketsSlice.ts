import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { TicketPriority, TicketStatusLabel } from '../../types/tickets'

export type TicketsUiState = {
  statusFilter: TicketStatusLabel | 'All'
  priorityFilter: TicketPriority | 'All'
  isNewDialogOpen: boolean
}

const initialState: TicketsUiState = {
  statusFilter: 'All',
  priorityFilter: 'All',
  isNewDialogOpen: false,
}

const ticketsSlice = createSlice({
  name: 'ticketsUi',
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<TicketStatusLabel | 'All'>) {
      state.statusFilter = action.payload
    },
    setPriorityFilter(state, action: PayloadAction<TicketPriority | 'All'>) {
      state.priorityFilter = action.payload
    },
    setNewDialogOpen(state, action: PayloadAction<boolean>) {
      state.isNewDialogOpen = action.payload
    },
  },
})

export const { setStatusFilter, setPriorityFilter, setNewDialogOpen } = ticketsSlice.actions
export default ticketsSlice.reducer


