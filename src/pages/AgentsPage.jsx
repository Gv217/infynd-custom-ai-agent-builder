import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useAgents } from '../hooks/useAgents'
import { useAuth } from '../hooks/useAuth'
import AgentCard from '../components/AgentCard'
import './AgentsPage.css'

export default function AgentsPage() {
  const { agents } = useAgents()
  const { role } = useAuth()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const roleAgents = agents.filter(a => a.department === role)

  const filtered = roleAgents.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase())
    const matchStatus = status === 'All' || a.status === status
    return matchSearch && matchStatus
  })

  return (
    <div className="agents-page animate-fadeIn">
      <div className="agents-page__header">
        <div>
          <h1 className="agents-page__title">My Agents</h1>
          <p className="agents-page__sub">{roleAgents.length} agent{roleAgents.length !== 1 ? 's' : ''} in your {role} workspace</p>
        </div>
      </div>

      <div className="agents-page__filters">
        <div className="agents-search">
          <Search size={14} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={`Search ${role} agents...`}
          />
        </div>
        <div className="agents-filter-group">
          {['All', 'active', 'idle'].map(s => (
            <button
              key={s}
              className={`filter-chip ${status === s ? 'filter-chip--active' : ''}`}
              onClick={() => setStatus(s)}
            >
              {s === 'All' ? 'All Status' : s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="agents-page__empty">
          <div className="empty__icon">🤖</div>
          <div className="empty__title">{roleAgents.length === 0 ? `No ${role} agents yet` : 'No agents match your search'}</div>
          <div className="empty__sub">
            {roleAgents.length === 0 ? 'Your admin will set up agents for your team. Check back soon.' : 'Try adjusting your search or status filter.'}
          </div>
        </div>
      ) : (
        <div className="agents-page__grid">
          {filtered.map((agent, i) => (
            <AgentCard key={agent.id} agent={agent} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}