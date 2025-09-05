import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../form/Button'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { clearCredentials } from '../../features/auth/authSlice'

export function Header() {
  const location = useLocation()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const token = useAppSelector((s) => s.auth.token)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        background: '#0f172a',
        color: 'white',
      }}
    >
      <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Link to="/tickets" style={{ color: 'white', textDecoration: location.pathname.startsWith('/tickets') ? 'underline' : 'none' }}>
          Tickets
        </Link>
      </nav>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {token && <Button label="New Ticket" onClick={() => navigate('/tickets/new')} />}
        {token && <Button label="Logout" onClick={() => dispatch(clearCredentials())} />}
      </div>
    </header>
  )
}


