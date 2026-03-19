import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Play, Pause, Trash2, Edit2, CheckCircle, Clock,
  Brain, Database, Shield, Zap, TrendingUp, Activity, Settings,
  ChevronRight, AlertTriangle, RefreshCw
} from 'lucide-react'
import { useAgents } from '../hooks/useAgents'
import './AgentDetailPage.css'

const MOCK_RUNS = [
  { id: 1, ts: '2026-03-19 14:02', status: 'success', duration: '12s', actions: 'Drafted 3 emails, updated 3 CRM records' },
  { id: 2, ts: '2026-03-18 09:01', status: 'success', duration: '9s', actions: 'Drafted 5 emails, updated 5 CRM records' },
  { id: 3, ts: '2026-03-17 09:00', status: 'warning', duration: '14s', actions: 'Drafted 2 emails — 1 lead had incomplete data, skipped' },
  { id: 4, ts: '2026-03-16 09:01', status: 'success', duration: '8s', actions: 'Drafted 4 emails, updated 4 CRM records' },
  { id: 5, ts: '2026-03-15 08:59', status: 'success', duration: '11s', actions: 'Drafted 6 emails, updated 6 CRM records' },
]

export default function AgentDetailPage() {
  const { id } = useParams()
  const { agents, updateAgent, deleteAgent } = useAgents()
  const navigate = useNavigate()
  const [tab, setTab] = useState('overview')
  const [running, setRunning] = useState(false)

  const agent = agents.find(a => a.id === id)

  if (!agent) return (
    <div className="detail-notfound">
      <div>Agent not found</div>
      <button onClick={() => navigate('/agents')}>← Back to Agents</button>
    </div>
  )

  const handleToggle = () => {
    updateAgent(id, { status: agent.status === 'active' ? 'idle' : 'active' })
  }

  const handleDelete = () => {
    if (window.confirm('Delete this agent?')) {
      deleteAgent(id)
      navigate('/agents')
    }
  }

  const handleRun = async () => {
    setRunning(true)
    await new Promise(r => setTimeout(r, 2000))
    updateAgent(id, { runs: agent.runs + 1, lastRun: 'just now' })
    setRunning(false)
  }

  const TABS = ['overview', 'runs', 'settings']

  return (
    <div className="detail animate-fadeIn">
      {/* Back */}
      <button className="detail__back" onClick={() => navigate('/agents')}>
        <ArrowLeft size={14} /> All Agents
      </button>

      {/* Header */}
      <div className="detail__header">
        <div className="detail__header-left">
          <div className="detail__icon" style={{ '--c': agent.color }}>
            {agent.name[0]}
          </div>
          <div>
            <div className="detail__dept">{agent.department}</div>
            <h1 className="detail__name">{agent.name}</h1>
            <p className="detail__desc">{agent.description}</p>
          </div>
        </div>
        <div className="detail__actions">
          <button
            className={`detail__run-btn ${running ? 'detail__run-btn--running' : ''}`}
            onClick={handleRun}
            disabled={running}
          >
            {running ? <><RefreshCw size={14} className="animate-spin" /> Running...</> : <><Play size={14} /> Run Now</>}
          </button>
          <button
            className={`detail__toggle-btn ${agent.status === 'active' ? 'detail__toggle-btn--active' : ''}`}
            onClick={handleToggle}
          >
            {agent.status === 'active' ? <><Pause size={13} /> Pause</> : <><Play size={13} /> Activate</>}
          </button>
          <button className="detail__delete-btn" onClick={handleDelete}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="detail__stats">
        {[
          { label: 'Total Runs', value: agent.runs, icon: Activity },
          { label: 'Success Rate', value: `${agent.successRate}%`, icon: TrendingUp },
          { label: 'Last Run', value: agent.lastRun, icon: Clock },
          { label: 'Trigger', value: agent.trigger, icon: Zap },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="detail__stat">
            <Icon size={14} />
            <div>
              <div className="detail__stat-value">{value}</div>
              <div className="detail__stat-label">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="detail__tabs">
        {TABS.map(t => (
          <button
            key={t}
            className={`detail__tab ${tab === t ? 'detail__tab--active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'overview' && (
        <div className="detail__content animate-fadeIn">
          <div className="detail__grid">
            {/* Prompt */}
            <div className="detail__card detail__card--full">
              <div className="detail__card-label">What this agent does</div>
              <div className="detail__card-body detail__prompt">{agent.prompt}</div>
            </div>

            {/* Tools */}
            <div className="detail__card">
              <div className="detail__card-label">Connected Tools</div>
              <div className="detail__tools">
                {agent.tools.map(t => (
                  <div key={t} className="detail__tool">
                    <div className="detail__tool-dot" />
                    {t}
                    <CheckCircle size={12} className="detail__tool-check" />
                  </div>
                ))}
              </div>
            </div>

            {/* Memory & KB */}
            <div className="detail__card">
              <div className="detail__card-label">Configuration</div>
              <div className="detail__config">
                <div className="detail__config-row">
                  <Brain size={14} />
                  <span>Persistent Memory</span>
                  <div className={`detail__badge ${agent.memoryEnabled ? 'detail__badge--on' : 'detail__badge--off'}`}>
                    {agent.memoryEnabled ? 'ON' : 'OFF'}
                  </div>
                </div>
                <div className="detail__config-row">
                  <Database size={14} />
                  <span>Knowledge Base</span>
                  <div className="detail__badge detail__badge--neutral">
                    {agent.knowledgeBase?.length || 0} files
                  </div>
                </div>
                <div className="detail__config-row">
                  <Shield size={14} />
                  <span>Safety Guardrails</span>
                  <div className="detail__badge detail__badge--on">Active</div>
                </div>
              </div>
            </div>

            {/* Guardrails detail */}
            <div className="detail__card detail__card--full">
              <div className="detail__card-label">Guardrails & Safety</div>
              <div className="detail__guardrails">
                {[
                  `Data access scoped to ${agent.department} tools only`,
                  'All outbound emails require human review before sending',
                  'Agent cannot access HR data from Sales context',
                  'All actions are logged and fully auditable',
                  'Rate limited to prevent runaway automation',
                ].map((g, i) => (
                  <div key={i} className="detail__guardrail">
                    <CheckCircle size={13} />
                    {g}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'runs' && (
        <div className="detail__content animate-fadeIn">
          <div className="detail__runs">
            <div className="runs__header">
              <span>Timestamp</span>
              <span>Status</span>
              <span>Duration</span>
              <span>Actions taken</span>
            </div>
            {MOCK_RUNS.map(run => (
              <div key={run.id} className="run__row">
                <span className="run__ts">{run.ts}</span>
                <span className={`run__status run__status--${run.status}`}>
                  {run.status === 'success' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                  {run.status}
                </span>
                <span className="run__duration">{run.duration}</span>
                <span className="run__actions">{run.actions}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="detail__content animate-fadeIn">
          <div className="detail__settings">
            <div className="settings__section">
              <div className="settings__section-title">General</div>
              <div className="settings__row">
                <div>
                  <div className="settings__label">Agent Name</div>
                  <div className="settings__value">{agent.name}</div>
                </div>
                <button className="settings__edit"><Edit2 size={13} /> Edit</button>
              </div>
              <div className="settings__row">
                <div>
                  <div className="settings__label">Department</div>
                  <div className="settings__value">{agent.department}</div>
                </div>
              </div>
            </div>

            <div className="settings__section">
              <div className="settings__section-title">Schedule & Trigger</div>
              <div className="settings__row">
                <div>
                  <div className="settings__label">Trigger Type</div>
                  <div className="settings__value">{agent.trigger}</div>
                </div>
                <button className="settings__edit"><Edit2 size={13} /> Edit</button>
              </div>
            </div>

            <div className="settings__section settings__section--danger">
              <div className="settings__section-title">Danger Zone</div>
              <div className="settings__row">
                <div>
                  <div className="settings__label">Delete Agent</div>
                  <div className="settings__value settings__value--muted">This action cannot be undone.</div>
                </div>
                <button className="settings__delete" onClick={handleDelete}>
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
