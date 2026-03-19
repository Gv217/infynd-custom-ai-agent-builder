import React, { createContext, useContext, useState, useEffect } from 'react'
import { googleLogout } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'

const AuthContext = createContext(null)

export const ROLES = {
  Sales: {
    label: 'Sales',
    color: '#6c63ff',
    gradient: 'linear-gradient(135deg, #6c63ff, #a78bfa)',
    icon: '💼',
    description: 'Lead research, outreach, CRM updates',
    dashboardLabel: 'Pipeline & Outreach',
  },
  HR: {
    label: 'HR',
    color: '#38bdf8',
    gradient: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
    icon: '👥',
    description: 'Resume screening, interviews, onboarding',
    dashboardLabel: 'Talent & People',
  },
  Finance: {
    label: 'Finance',
    color: '#fbbf24',
    gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    icon: '📊',
    description: 'Invoice tracking, approvals, payments',
    dashboardLabel: 'Invoices & Payments',
  },
  Marketing: {
    label: 'Marketing',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, #10b981, #34d399)',
    icon: '📣',
    description: 'Campaigns, content, performance reports',
    dashboardLabel: 'Campaigns & Content',
  },
  Support: {
    label: 'Support',
    color: '#f87171',
    gradient: 'linear-gradient(135deg, #ef4444, #f87171)',
    icon: '🎧',
    description: 'Ticket handling, escalations, replies',
    dashboardLabel: 'Tickets & Escalations',
  },
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(() => {
    try {
      const saved = sessionStorage.getItem('agentforge_auth')
      return saved ? JSON.parse(saved) : { user: null, role: null, step: 'role' }
    } catch {
      return { user: null, role: null, step: 'role' }
    }
  })

  useEffect(() => {
    sessionStorage.setItem('agentforge_auth', JSON.stringify(authState))
  }, [authState])

  const selectRole = (role) => {
    if (window.google?.accounts?.id) window.google.accounts.id.cancel()
    setAuthState(prev => ({ ...prev, role, step: 'google', error: null }))
  }

  const onGoogleSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential)
      const user = {
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
        picture: decoded.picture,
        googleId: decoded.sub,
      }
      setAuthState(prev => ({ ...prev, user, step: 'done' }))
    } catch {
      onGoogleError()
    }
  }

  const onGoogleError = () => {
    setAuthState(prev => ({ ...prev, step: 'google', error: 'Google sign-in failed. Please try again.' }))
  }

  const logout = () => {
    googleLogout()
    if (window.google?.accounts?.id) window.google.accounts.id.cancel()
    sessionStorage.removeItem('agentforge_auth')
    setAuthState({ user: null, role: null, step: 'role' })
  }

  const goBackToRoleSelect = () => {
    if (window.google?.accounts?.id) window.google.accounts.id.cancel()
    setAuthState({ user: null, role: null, step: 'role' })
  }

  const isAuthenticated = authState.step === 'done' && !!authState.user

  return (
    <AuthContext.Provider value={{
      ...authState,
      isAuthenticated,
      onGoogleSuccess,
      onGoogleError,
      selectRole,
      logout,
      goBackToRoleSelect,
      roleConfig: authState.role ? ROLES[authState.role] : null,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}