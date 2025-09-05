import { ReactNode, useEffect } from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter, useLocation } from 'react-router-dom'
import { store } from './store'
import { useAppSelector } from './hooks'
import { ticketsHubClient } from '../services/signalrClient'
import { refreshBus } from '../services/refreshBus'

type AppProvidersProps = {
  children: ReactNode
}

function SignalRBootstrapper() {
  const token = useAppSelector((s) => s.auth.token)
  const location = useLocation()
  useEffect(() => {
    if (!token || location.pathname.startsWith('/login')) {
      void ticketsHubClient.stop()
      return
    }
    void ticketsHubClient.start(
      {
        ticketCreated: () => refreshBus.emit('tickets:refresh'),
        ticketUpdated: (id) => refreshBus.emit('ticket:refresh', id),
        ticketAssigned: (id) => refreshBus.emit('ticket:refresh', id),
      },
      token,
    )
  }, [location.pathname, token])
  return null
}

export function AppProviders(props: AppProvidersProps) {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <SignalRBootstrapper />
        {props.children}
      </BrowserRouter>
    </Provider>
  )
}


