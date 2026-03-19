import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Bot, PlusCircle, ChevronLeft, ChevronRight, Zap, LogOut, Activity } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import './Layout.css'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/builder', icon: PlusCircle, label: 'Build New Agent' },
  { to: '/agents', icon: Bot, label: 'My Agents' },
]

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const { user, role, roleConfig, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className={`layout ${collapsed ? 'layout--collapsed' : ''}`}>
      <aside className="sidebar" style={{ '--role-color': roleConfig?.color || '#6c63ff', '--role-gradient': roleConfig?.gradient || 'linear-gradient(135deg,#6c63ff,#a78bfa)' }}>

        <div className="sidebar__logo" onClick={() => navigate('/')}>
          <div className="sidebar__logo-icon"><Zap size={18} /></div>
          {!collapsed && <span className="sidebar__logo-text">AgentForge</span>}
        </div>

        {!collapsed && roleConfig && (
          <div className="sidebar__role-badge">
            <span>{roleConfig.icon}</span>
            <span>{role}</span>
          </div>
        )}
        {collapsed && roleConfig && (
          <div className="sidebar__role-icon" title={role}>{roleConfig.icon}</div>
        )}

        <nav className="sidebar__nav">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''} ${label === 'Build New Agent' ? 'sidebar__link--build' : ''}`
              }
              title={collapsed ? label : ''}
            >
              <Icon size={18} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__bottom">
          {!collapsed && user && (
            <div className="sidebar__user">
              <div className="sidebar__user-avatar">{user.avatar}</div>
              <div className="sidebar__user-info">
                <div className="sidebar__user-name">{user.name}</div>
                <div className="sidebar__user-email">{user.email}</div>
              </div>
            </div>
          )}
          <button className="sidebar__link sidebar__link--logout" onClick={handleLogout} title={collapsed ? 'Sign out' : ''}>
            <LogOut size={18} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>

        <button className="sidebar__toggle" onClick={() => setCollapsed(v => !v)}>
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </aside>

      <main className="layout__main">
        <div className="layout__topbar">
          <div className="topbar__status">
            <Activity size={14} />
            <span>Agents running</span>
          </div>
          <div className="topbar__user">
            <div className="topbar__avatar" style={{ background: roleConfig?.gradient }}>{user?.avatar || 'AF'}</div>
            <div className="topbar__user-detail">
              <span className="topbar__user-name">{user?.name || 'User'}</span>
              <span className="topbar__user-role" style={{ color: roleConfig?.color }}>{role} Workspace</span>
            </div>
          </div>
        </div>
        <div className="layout__content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}