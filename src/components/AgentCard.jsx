import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Clock, CheckCircle, AlertCircle, Database, Brain } from 'lucide-react'
import './AgentCard.css'

const TOOL_ICONS = { Gmail: '✉', Slack: '💬', Salesforce: '☁', 'Google Sheets': '📊', 'Google Analytics': '📈', HubSpot: '🟠', QuickBooks: '💰', LinkedIn: '🔵', Workday: '🏢', Default: '🔧' }

export default function AgentCard({ agent, index = 0 }) {
  const navigate = useNavigate()

  return (
    <div
      className="agent-card animate-fadeIn"
      style={{ animationDelay: `${index * 0.07}s`, '--agent-color': agent.color }}
      onClick={() => navigate(`/agents/${agent.id}`)}
    >
      <div className="agent-card__top">
        <div className="agent-card__left">
          <div className="agent-card__icon">
            <span>{agent.name[0]}</span>
          </div>
          <div>
            <div className="agent-card__name">{agent.name}</div>
            <div className="agent-card__dept">{agent.department}</div>
          </div>
        </div>
        <div className={`agent-card__status agent-card__status--${agent.status}`}>
          {agent.status === 'active' ? <Play size={10} /> : <Clock size={10} />}
          {agent.status}
        </div>
      </div>

      <p className="agent-card__desc">{agent.description}</p>

      <div className="agent-card__tools">
        {agent.tools.slice(0, 3).map(t => (
          <span key={t} className="agent-card__tool">
            {TOOL_ICONS[t] || TOOL_ICONS.Default} {t}
          </span>
        ))}
        {agent.tools.length > 3 && <span className="agent-card__tool">+{agent.tools.length - 3}</span>}
      </div>

      <div className="agent-card__footer">
        <div className="agent-card__stat">
          <CheckCircle size={12} />
          <span>{agent.successRate}% success</span>
        </div>
        <div className="agent-card__stat">
          <Clock size={12} />
          <span>{agent.lastRun}</span>
        </div>
        <div className="agent-card__badges">
          {agent.memoryEnabled && (
            <div className="agent-card__badge" title="Persistent Memory">
              <Brain size={10} /> Memory
            </div>
          )}
          {agent.knowledgeBase?.length > 0 && (
            <div className="agent-card__badge" title="Knowledge Base">
              <Database size={10} /> KB
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
