export const mockAuth = {
  login: async (username: string, password: string) => {
    // Simulate server delay
    await new Promise((r) => setTimeout(r, 600))
    const u = (username || '').trim().toLowerCase()
    const p = (password || '')
    // check stored users first
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const found = users.find((x: any) => x.username === u && x.password === p)
    if (found) {
      return { user: { username: found.username }, token: 'mock-jwt-token' }
    }

    // fallback demo admin
    if (u === 'admin' && p === 'password') {
      const res = { user: { username: 'admin' }, token: 'mock-jwt-token' }
      return res
    }
    throw new Error('Invalid credentials')
  },
  register: async (username: string, password: string) => {
    await new Promise((r) => setTimeout(r, 600))
    const u = (username || '').trim().toLowerCase()
    if (!u) throw new Error('Username required')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    if (users.find((x: any) => x.username === u)) throw new Error('Username already exists')
    // NOTE: passwords stored in plaintext for demo only. Replace with backend + hashing in production.
    users.push({ username: u, password })
    localStorage.setItem('users', JSON.stringify(users))
    return { username: u }
  },
}
