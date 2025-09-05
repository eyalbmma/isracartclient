import { useState } from 'react'
import { TextField } from '../../../components/form/TextField'
import { Button } from '../../../components/form/Button'
import { useAppDispatch } from '../../../app/hooks'
import { setCredentials } from '../authSlice'
import api from '../../../api/client'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onLogin() {
    setLoading(true)
    setError(null)
    try {
      const res = await api.post<{ token: string; agent: { id: string; name: string; email: string } }>(
        'api/Auth/login',
        { email, password },
      )
      dispatch(setCredentials({ token: res.data.token, userName: res.data.agent.name }))
      window.location.href = '/tickets'
    } catch (e: any) {
      setError(e.message ?? 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        void onLogin()
      }}
      style={{ display: 'grid', gap: 8, maxWidth: 360 }}
    >
      <h2>Login</h2>
      <TextField id="email" label="Email" value={email} onChange={(v) => setEmail(v)} />
      <TextField id="pass" label="Password" type="password" value={password} onChange={(v) => setPassword(v)} />
      {error && <div role="alert">{error}</div>}
      <Button type="submit" variant="primary" label={loading ? 'Logging in…' : 'Login'} disabled={loading} />
    </form>
  )
}


