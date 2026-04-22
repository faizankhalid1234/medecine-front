/** Fired after token/user in localStorage change (same tab). */
export const AUTH_CHANGE_EVENT = 'medicare-auth-change'

export function notifyAuthChange() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT))
}

/** Offline demo visitor — works when backend has no demo user. */
export function applyLocalDemoSession() {
  if (typeof window === 'undefined') return
  const email = process.env.NEXT_PUBLIC_DEMO_EMAIL || 'demo@medicare.com'
  const user = {
    _id: 'demo-local',
    name: 'Demo Visitor',
    email,
    demo: true,
  }
  localStorage.setItem('token', 'demo-local-token')
  localStorage.setItem('user', JSON.stringify(user))
  notifyAuthChange()
}
