import LoginPage from '../features/auth/pages/LoginPage'
import { useRoutes } from 'react-router-dom'
import TicketsPage from '../features/tickets/pages/TicketsPage'
import TicketDetailsPage from '../features/tickets/pages/TicketDetailsPage'
import NewTicketPage from '../features/tickets/pages/NewTicketPage'
import { AppShell } from '../components/layout/AppShell'
// Removed auth gating

export function AppRoutes() {
  const routes = useRoutes([
    { path: '/', element: <AppShell><LoginPage /></AppShell> },
    { path: '/tickets', element: <AppShell><TicketsPage /></AppShell> },
    { path: '/tickets/new', element: <AppShell><NewTicketPage /></AppShell> },
    { path: '/tickets/:id', element: <AppShell><TicketDetailsPage /></AppShell> },
    { path: '*', element: <AppShell><LoginPage /></AppShell> },
  ])
  return routes
}


