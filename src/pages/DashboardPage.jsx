import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, Zap, TrendingUp, ArrowRight, Activity, PlusCircle } from 'lucide-react'
import { useAgents } from '../hooks/useAgents'
import { useAuth } from '../hooks/useAuth'
import AgentCard from '../components/AgentCard'
import './DashboardPage.css'

export default function DashboardPage() {
  const { agents } = useAgents()
  const { user, role, roleConfig } = useAuth()
  const navigate = useNavigate()

  const displayAgents = agents.filter(a => a.department === role)

  const active = displayAgents.filter(a => a.status === 'active').length
  const totalRuns = displayAgents.reduce((s, a) => s + a.runs, 0)
  const avgSuccess = displayAgents.length > 0
    ? Math.round(displayAgents.reduce((s, a) => s + a.successRate, 0) / displayAgents.length)
    : 0

  const STATS = [
    { label: 'Active Agents', value: active, icon: Bot, color: roleConfig?.color || '#6c63ff' },
    { label: 'Total Runs', value: totalRuns.toLocaleString(), icon: Activity, color: '#38bdf8' },
    { label: 'Avg Success Rate', value: displayAgents.length > 0 ? `${avgSuccess}%` : '—', icon: TrendingUp, color: '#34d399' },
    { label: 'Hours Saved (Est.)', value: Math.round(totalRuns * 0.4), icon: Zap, color: '#fbbf24' },
  ]

  const firstName = user?.name?.split(' ')[0] || 'there'

  return (
    <div className="dashboard animate-fadeIn">

      {/* Header row — title left, Build New Agent button right */}
      <div className="dashboard__header">
        <div>
          <div className="dashboard__role-tag" style={{
            color: roleConfig?.color,
            borderColor: `color-mix(in srgb, ${roleConfig?.color} 30%, transparent)`,
            background: `color-mix(in srgb, ${roleConfig?.color} 10%, transparent)`
          }}>
            {roleConfig?.icon} {role} Workspace · {roleConfig?.dashboardLabel}
          </div>
          <h1 className="dashboard__title">Good day, {firstName} 👋</h1>
          <p className="dashboard__sub">Here's what your {role} agents are doing.</p>
        </div>

        {/* Build New Agent — top right of content, exactly like the image */}
        <button
          className="dashboard__cta"
          style={{ background: roleConfig?.gradient }}
          onClick={() => navigate('/builder')}
        >
          <PlusCircle size={16} />
          Build New Agent
        </button>
      </div>

      {/* Stats */}
      <div className="dashboard__stats">
        {STATS.map(({ label, value, icon: Icon, color }, i) => (
          <div key={label} className="stat__card animate-fadeIn" style={{ animationDelay: `${i * 0.08}s`, '--stat-color': color }}>
            <div className="stat__icon"><Icon size={18} /></div>
            <div className="stat__value">{value}</div>
            <div className="stat__label">{label}</div>
          </div>
        ))}
      </div>

      {/* Agents */}
      <div className="dashboard__agents-header">
        <h2 className="dashboard__section-title">Your {role} Agents</h2>
        <button className="view-all" onClick={() => navigate('/agents')}>
          View all <ArrowRight size={13} />
        </button>
      </div>

      {displayAgents.length === 0 ? (
        <div className="dashboard__empty">
          <div className="dashboard__empty-icon">🤖</div>
          <div className="dashboard__empty-title">No {role} agents yet</div>
          <div className="dashboard__empty-sub">Build your first agent using the button above.</div>
        </div>
      ) : (
        <div className="dashboard__agents">
          {displayAgents.map((agent, i) => (
            <AgentCard key={agent.id} agent={agent} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}