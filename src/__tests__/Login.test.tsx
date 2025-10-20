import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import LoginPage from '../pages/LoginPage'
import { AuthProvider } from '../auth/AuthContext'
import { BrowserRouter } from 'react-router-dom'

describe('Login page', () => {
  it('renders and shows validation', async () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <LoginPage />
        </BrowserRouter>
      </AuthProvider>
    )

    const btn = screen.getByRole('button', { name: /login/i })
    fireEvent.click(btn)

    expect(await screen.findByText(/Username is required|Password is required/i)).toBeTruthy()
  })
})
