import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'
import { Zap, ChevronRight, ArrowLeft, Shield } from 'lucide-react'
import { useAuth, ROLES } from '../hooks/useAuth'
import './LoginPage.css'

const ROLE_LIST = Object.values(ROLES)

export default function LoginPage() {
  const { step, role, roleConfig, error, selectRole, onGoogleSuccess, onGoogleError, isAuthenticated, goBackToRoleSelect } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated])

  const handleGoogleClick = () => {
    if (window.google?.accounts?.id) window.google.accounts.id.cancel()
  }

  return (
    <div className="login" style={{
      '--role-color': roleConfig?.color || '#6c63ff',
      '--role-gradient': roleConfig?.gradient || 'linear-gradient(135deg,#6c63ff,#a78bfa)'
    }}>
      <div className="login__bg">
        <div className="login__bg-orb login__bg-orb--1" />
        <div className="login__bg-orb login__bg-orb--2" />
        <div className="login__bg-orb login__bg-orb--3" />
        <div className="login__bg-grid" />
      </div>

      <button className="login__back-to-site" onClick={() => navigate('/')}>
        <ArrowLeft size={15} />
        <span>Back to website</span>
      </button>

      <div className="login__card">
        <div className="login__logo">
          <div className="login__logo-icon"><Zap size={20} /></div>
          <span className="login__logo-text">AgentForge</span>
        </div>

        {step === 'role' && (
          <div className="login__step animate-fadeIn">
            <div className="login__step-header">
              <h1 className="login__title">Who are you?</h1>
              <p className="login__subtitle">Select your department to get a workspace tuned for your team's needs.</p>
            </div>
            <div className="login__roles">
              {ROLE_LIST.map((r) => (
                <button
                  key={r.label}
                  className="role-card"
                  style={{ '--rc': r.color, '--rg': r.gradient }}
                  onClick={() => selectRole(r.label)}
                >
                  <div className="role-card__left">
                    <div className="role-card__icon">{r.icon}</div>
                    <div>
                      <div className="role-card__name">{r.label}</div>
                      <div className="role-card__desc">{r.description}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="role-card__arrow" />
                </button>
              ))}
            </div>
            <div className="login__footer-note">
              <Shield size={12} />
              <span>Your workspace is scoped to your department's data & tools only</span>
            </div>
          </div>
        )}

        {step === 'google' && roleConfig && (
          <div className="login__step animate-fadeIn">
            <button className="login__back" onClick={goBackToRoleSelect}>
              <ArrowLeft size={14} /> Change role
            </button>
            <div className="login__step-header">
              <div className="login__role-badge" style={{ '--rc': roleConfig.color }}>
                <span>{roleConfig.icon}</span>
                <span>{roleConfig.label}</span>
              </div>
              <h1 className="login__title">Sign in to your workspace</h1>
              <p className="login__subtitle">
                You're joining the <strong style={{ color: roleConfig.color }}>{roleConfig.label}</strong> workspace.
                Continue with your Google account.
              </p>
            </div>
            {error && <div className="login__error">{error}</div>}
            <div className="login__google-area" onClick={handleGoogleClick}>
              <div className="google-btn-wrapper">
                <GoogleLogin
                  onSuccess={onGoogleSuccess}
                  onError={onGoogleError}
                  useOneTap={false}
                  auto_select={false}
                  theme="filled_black"
                  size="large"
                  width="380"
                  text="continue_with"
                  shape="rectangular"
                  prompt="select_account"
                />
              </div>
              <div className="login__divider"><span>Secured by Google OAuth 2.0</span></div>
              <div className="login__security-pills">
                <div className="security-pill"><Shield size={10} /> SSO Enabled</div>
                <div className="security-pill">🔒 Role-scoped access</div>
                <div className="security-pill">✓ Zero trust</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="login__brand-strip">
        AgentForge · InFynd AIM 2026 · March 19–20
      </div>
    </div>
  )
}