import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, ChevronRight, CheckCircle, Bot, Loader, Database, Brain, Zap, Shield, AlertTriangle } from 'lucide-react'
import { useAgents } from '../hooks/useAgents'
import { useAuth } from '../hooks/useAuth'
import './BuilderPage.css'

const ROLE_EXAMPLES = {
  Sales: [
    "Every Monday morning, check our Salesforce pipeline for leads that haven't been contacted in 7 days. Draft a personalised follow-up email for each and put them in my drafts folder.",
    "When a new lead fills our contact form, research them on LinkedIn and send a personalised introduction email within 1 hour.",
    "Every Friday, pull this week's closed deals from Salesforce and send a summary report to the sales team Slack channel.",
    "Daily at 9am, check for any CRM tasks overdue by more than 2 days and send reminders to the assigned sales reps.",
  ],
  HR: [
    "When a new resume lands in hr@company.com, compare it to our open job requirements and send an interview invite or polite rejection.",
    "Every Monday, pull the list of new hires starting this week and send them a welcome email with onboarding instructions.",
    "Weekly on Friday, send a reminder to all managers to complete pending performance reviews in the HR system.",
    "When a candidate accepts an offer, automatically create their onboarding checklist and notify the IT team to set up accounts.",
  ],
  Finance: [
    "Daily at 9am, check QuickBooks for invoices overdue by 7+ days and send a polite payment reminder to each client.",
    "Every Monday, generate a cash flow summary from QuickBooks and send it to the finance team Slack channel.",
    "When an invoice is marked overdue by 30 days, escalate to the finance manager and send a final notice to the client.",
    "Weekly, pull all pending expense approvals and send a digest to the relevant managers for sign-off.",
  ],
  Marketing: [
    "Every Friday at 4pm, pull this week's campaign metrics from HubSpot, write a 3-bullet summary and post it to #marketing-updates on Slack.",
    "When a blog post is published, automatically share it across our LinkedIn and Twitter accounts with a custom caption.",
    "Every Monday, pull last week's top performing content and send a report to the marketing team with recommendations.",
    "Daily, monitor our brand mentions on social media and flag any negative sentiment to the marketing manager.",
  ],
  Support: [
    "When a new support ticket arrives, classify it by priority and assign it to the right team member based on their expertise.",
    "Every hour, check for tickets that have been open for more than 4 hours without a response and send an alert to the team.",
    "When a ticket is marked resolved, automatically send a customer satisfaction survey to the client.",
    "Daily at 5pm, generate a support ticket summary showing open, resolved, and escalated tickets and post to #support-team Slack.",
  ],
}

const DEPT_MAP = {
  sales: { color: '#6c63ff', tools: ['Gmail', 'Salesforce', 'LinkedIn'] },
  hr: { color: '#38bdf8', tools: ['Gmail', 'Google Sheets', 'Workday'] },
  marketing: { color: '#34d399', tools: ['Slack', 'HubSpot', 'Google Analytics'] },
  finance: { color: '#fbbf24', tools: ['Gmail', 'QuickBooks', 'Slack'] },
  support: { color: '#f87171', tools: ['Gmail', 'Slack', 'Zendesk'] },
}

function detectDept(prompt) {
  const p = prompt.toLowerCase()
  if (p.includes('resume') || p.includes('interview') || p.includes('candidate') || p.includes('hr')) return 'HR'
  if (p.includes('invoice') || p.includes('payment') || p.includes('finance') || p.includes('quickbooks')) return 'Finance'
  if (p.includes('campaign') || p.includes('marketing') || p.includes('hubspot') || p.includes('analytics')) return 'Marketing'
  if (p.includes('ticket') || p.includes('support') || p.includes('zendesk')) return 'Support'
  return 'Sales'
}

function detectTrigger(prompt) {
  const p = prompt.toLowerCase()
  if (p.includes('every') || p.includes('daily') || p.includes('weekly') || p.includes('monday') || p.includes('friday')) return 'scheduled'
  if (p.includes('when') || p.includes('arrives') || p.includes('lands') || p.includes('receives')) return 'event'
  return 'manual'
}

function generateAgentName(prompt, dept) {
  if (dept === 'HR') return 'Resume Screener'
  if (dept === 'Finance') return 'Invoice Chaser'
  if (dept === 'Marketing') return 'Campaign Reporter'
  if (dept === 'Support') return 'Ticket Handler'
  const p = prompt.toLowerCase()
  if (p.includes('follow-up') || p.includes('follow up') || p.includes('outreach')) return 'Outreach Agent'
  if (p.includes('research') || p.includes('lead')) return 'Lead Researcher'
  return 'Sales Assistant'
}

export default function BuilderPage() {
  const [prompt, setPrompt] = useState('')
  const [step, setStep] = useState('input')
  const [logs, setLogs] = useState([])
  const [builtAgent, setBuiltAgent] = useState(null)
  const [clarification, setClarification] = useState(null)
  const { simulateBuild, addAgent } = useAgents()
  const { role, roleConfig } = useAuth()
  const navigate = useNavigate()
  const logRef = useRef(null)

  // Get examples for this role only
  const examples = ROLE_EXAMPLES[role] || ROLE_EXAMPLES.Sales

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [logs])

  const handleBuild = async () => {
    if (!prompt.trim() || prompt.length < 20) return
    if (prompt.split(' ').length < 8) {
      setClarification('Your description is a bit short. Could you add more detail — like which tools to use, when it should run, and what exactly it should do?')
      return
    }

    setClarification(null)
    setStep('building')
    setLogs([])

    const dept = detectDept(prompt)
    const trigger = detectTrigger(prompt)
    const deptKey = dept.toLowerCase()
    const deptInfo = DEPT_MAP[deptKey] || DEPT_MAP.sales

    await simulateBuild(prompt, (msg) => {
      setLogs(prev => [...prev, { msg, ts: new Date().toLocaleTimeString() }])
    })

    const agent = {
      id: Date.now().toString(),
      name: generateAgentName(prompt, dept),
      description: prompt.slice(0, 120) + (prompt.length > 120 ? '...' : ''),
      department: role,
      status: 'idle',
      trigger,
      tools: deptInfo.tools,
      runs: 0,
      lastRun: 'Never',
      successRate: 100,
      prompt,
      memoryEnabled: prompt.toLowerCase().includes('context') || prompt.toLowerCase().includes('previous'),
      knowledgeBase: [],
      color: roleConfig?.color || deptInfo.color,
    }

    setBuiltAgent(agent)
    setStep('preview')
  }

  const handleDeploy = () => {
    if (builtAgent) {
      addAgent({ ...builtAgent, status: 'active' })
      navigate(`/agents/${builtAgent.id}`)
    }
  }

  const handleReset = () => {
    setStep('input')
    setPrompt('')
    setLogs([])
    setBuiltAgent(null)
    setClarification(null)
  }

  return (
    <div className="builder animate-fadeIn">
      <div className="builder__header">
        <h1 className="builder__title">Build an Agent</h1>
        <p className="builder__sub">Describe what you need in plain language. AgentForge does the rest.</p>
      </div>

      {step === 'input' && (
        <div className="builder__input-stage">
          <div className="builder__prompt-box">
            <div className="builder__prompt-label">
              <Sparkles size={14} />
              Describe your agent's job
            </div>
            <textarea
              className="builder__textarea"
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder={`e.g. ${examples[0].slice(0, 120)}...`}
              rows={5}
              onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) handleBuild() }}
            />
            <div className="builder__prompt-footer">
              <span className="builder__prompt-hint">{prompt.length > 0 ? `${prompt.length} chars` : '⌘↵ to build'}</span>
              <button
                className={`builder__build-btn ${prompt.length < 20 ? 'builder__build-btn--disabled' : ''}`}
                onClick={handleBuild}
                disabled={prompt.length < 20}
              >
                <Zap size={16} />
                Build Agent
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {clarification && (
            <div className="builder__clarification">
              <AlertTriangle size={14} />
              <span>{clarification}</span>
            </div>
          )}

          <div className="builder__safety">
            <Shield size={13} />
            <span>AgentForge applies safety guardrails automatically — agents can't access data outside their department or send emails without a review step unless you explicitly allow it.</span>
          </div>

          {/* Role-specific examples only */}
          <div className="builder__examples">
            <div className="builder__examples-label">Try a {role} example</div>
            <div className="builder__examples-grid">
              {examples.map((ex, i) => (
                <button key={i} className="builder__example" onClick={() => setPrompt(ex)}>
                  <span className="builder__example-dept" style={{ color: roleConfig?.color }}>{role}</span>
                  <span>{ex.slice(0, 90)}...</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'building' && (
        <div className="builder__building animate-fadeIn">
          <div className="builder__building-header">
            <div className="builder__spinner">
              <Loader size={24} className="animate-spin" />
            </div>
            <h2 className="builder__building-title">Building your agent...</h2>
            <p className="builder__building-sub">Analysing your request and configuring the workflow</p>
          </div>
          <div className="builder__log" ref={logRef}>
            {logs.map((log, i) => (
              <div key={i} className="builder__log-line animate-slideIn">
                <span className="builder__log-ts">{log.ts}</span>
                <CheckCircle size={12} className="builder__log-check" />
                <span>{log.msg}</span>
              </div>
            ))}
            {logs.length < 9 && (
              <div className="builder__log-cursor">
                <span className="builder__log-ts">—</span>
                <Loader size={12} className="animate-spin" style={{ color: 'var(--accent2)' }} />
                <span style={{ color: 'var(--text3)' }}>Working...</span>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 'preview' && builtAgent && (
        <div className="builder__preview animate-fadeIn">
          <div className="builder__preview-header">
            <div className="builder__preview-icon" style={{ '--c': builtAgent.color }}>
              <Bot size={24} />
            </div>
            <div>
              <div className="builder__preview-ready">Agent Ready</div>
              <h2 className="builder__preview-name">{builtAgent.name}</h2>
            </div>
          </div>

          <div className="builder__preview-grid">
            <div className="preview__section">
              <div className="preview__label">What it does</div>
              <div className="preview__value">{builtAgent.prompt}</div>
            </div>
            <div className="preview__row">
              <div className="preview__item">
                <div className="preview__label">Department</div>
                <div className="preview__chip" style={{ '--c': builtAgent.color }}>{builtAgent.department}</div>
              </div>
              <div className="preview__item">
                <div className="preview__label">Trigger</div>
                <div className="preview__chip preview__chip--neutral">{builtAgent.trigger}</div>
              </div>
            </div>
            <div className="preview__section">
              <div className="preview__label">Connected Tools</div>
              <div className="preview__tools">
                {builtAgent.tools.map(t => (
                  <span key={t} className="preview__tool">{t}</span>
                ))}
              </div>
            </div>
            <div className="preview__row">
              <div className="preview__feature">
                <Brain size={14} />
                <div>
                  <div className="preview__feature-title">Persistent Memory</div>
                  <div className="preview__feature-sub">{builtAgent.memoryEnabled ? 'Enabled — recalls past runs' : 'Disabled'}</div>
                </div>
                <div className={`preview__toggle ${builtAgent.memoryEnabled ? 'preview__toggle--on' : ''}`} />
              </div>
              <div className="preview__feature">
                <Database size={14} />
                <div>
                  <div className="preview__feature-title">Knowledge Base</div>
                  <div className="preview__feature-sub">Upload files to customise</div>
                </div>
                <button className="preview__upload">Upload</button>
              </div>
            </div>
            <div className="preview__guardrails">
              <Shield size={14} />
              <div>
                <div className="preview__guardrails-title">Safety Guardrails Active</div>
                <div className="preview__guardrails-list">
                  <span>✓ Data access limited to {builtAgent.department} tools only</span>
                  <span>✓ Emails require human review before sending</span>
                  <span>✓ All actions logged and auditable</span>
                </div>
              </div>
            </div>
          </div>

          <div className="builder__preview-actions">
            <button className="builder__reset" onClick={handleReset}>Start Over</button>
            <button className="builder__deploy" onClick={handleDeploy}>
              <Zap size={16} />
              Deploy Agent
            </button>
          </div>
        </div>
      )}
    </div>
  )
}