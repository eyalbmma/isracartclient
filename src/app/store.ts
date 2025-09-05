import { configureStore } from '@reduxjs/toolkit'
import ticketsUiReducer from '../features/tickets/ticketsSlice'
import authReducer from '../features/auth/authSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ticketsUi: ticketsUiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


