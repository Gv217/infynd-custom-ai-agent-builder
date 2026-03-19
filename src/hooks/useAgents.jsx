import React, { createContext, useContext, useState, useCallback } from 'react'

const AgentContext = createContext(null)

const SAMPLE_AGENTS = [
  {
    id: '1',
    name: 'Sales Outreach Bot',
    description: 'Researches leads, drafts personalized outreach emails, and updates CRM automatically.',
    department: 'Sales',
    status: 'active',
    trigger: 'scheduled',
    tools: ['Gmail', 'Salesforce', 'LinkedIn'],
    runs: 142,
    lastRun: '2 hours ago',
    successRate: 96,
    prompt: 'Every Monday morning, pull new leads from Salesforce, research them on LinkedIn, and draft personalized outreach emails for the sales team to review.',
    memoryEnabled: true,
    knowledgeBase: ['sales_playbook.pdf', 'product_overview.docx'],
    color: '#6c63ff',
  },
  {
    id: '2',
    name: 'Resume Screener',
    description: 'Screens incoming resumes against job requirements and sends interview invites automatically.',
    department: 'HR',
    status: 'active',
    trigger: 'event',
    tools: ['Gmail', 'Google Sheets', 'Workday'],
    runs: 89,
    lastRun: '30 min ago',
    successRate: 98,
    prompt: 'When a new resume arrives in the HR inbox, screen it against our open roles criteria and either send an interview invite or a polite rejection.',
    memoryEnabled: false,
    knowledgeBase: ['hiring_criteria_2026.pdf'],
    color: '#38bdf8',
  },
  {
    id: '3',
    name: 'Campaign Summarizer',
    description: 'Writes weekly campaign performance summaries and posts updates to Slack.',
    department: 'Marketing',
    status: 'idle',
    trigger: 'scheduled',
    tools: ['Slack', 'Google Analytics', 'HubSpot'],
    runs: 24,
    lastRun: '1 day ago',
    successRate: 100,
    prompt: 'Every Friday at 4pm, pull this week\'s campaign metrics, write a concise performance summary, and post it to the #marketing-updates Slack channel.',
    memoryEnabled: true,
    knowledgeBase: [],
    color: '#34d399',
  },
  {
    id: '4',
    name: 'Invoice Chaser',
    description: 'Monitors overdue invoices and sends escalating follow-up emails on schedule.',
    department: 'Finance',
    status: 'active',
    trigger: 'scheduled',
    tools: ['Gmail', 'QuickBooks', 'Slack'],
    runs: 56,
    lastRun: '3 hours ago',
    successRate: 91,
    prompt: 'Check QuickBooks daily for invoices overdue by 7, 14, and 30 days. Send appropriate follow-up emails and notify the finance team on Slack for anything over 30 days.',
    memoryEnabled: true,
    knowledgeBase: ['payment_terms.pdf'],
    color: '#fbbf24',
  },
]

export function AgentProvider({ children }) {
  const [agents, setAgents] = useState(SAMPLE_AGENTS)
  const [building, setBuilding] = useState(false)
  const [buildLog, setBuildLog] = useState([])

  const addAgent = useCallback((agent) => {
    setAgents(prev => [agent, ...prev])
  }, [])

  const updateAgent = useCallback((id, updates) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a))
  }, [])

  const deleteAgent = useCallback((id) => {
    setAgents(prev => prev.filter(a => a.id !== id))
  }, [])

  const simulateBuild = useCallback(async (prompt, onLog) => {
    const steps = [
      { msg: 'Analysing your request...', delay: 600 },
      { msg: 'Identifying department and use case...', delay: 800 },
      { msg: 'Selecting required tools and integrations...', delay: 700 },
      { msg: 'Designing workflow triggers...', delay: 600 },
      { msg: 'Setting up knowledge base hooks...', delay: 500 },
      { msg: 'Configuring memory and context...', delay: 700 },
      { msg: 'Generating agent workflow...', delay: 900 },
      { msg: 'Running safety checks...', delay: 600 },
      { msg: 'Agent ready to deploy!', delay: 400 },
    ]

    for (const step of steps) {
      await new Promise(r => setTimeout(r, step.delay))
      onLog(step.msg)
    }
  }, [])

  return (
    <AgentContext.Provider value={{ agents, addAgent, updateAgent, deleteAgent, simulateBuild, building, setBuilding, buildLog, setBuildLog }}>
      {children}
    </AgentContext.Provider>
  )
}

export function useAgents() {
  return useContext(AgentContext)
}