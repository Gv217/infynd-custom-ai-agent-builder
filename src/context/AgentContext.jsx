import React, { createContext, useState, useContext } from 'react';
import { Target, ClipboardList, PenTool, CircleDollarSign, Ticket, CheckCircle2 } from 'lucide-react';

const INITIAL_AGENTS = [
  { id: '1', name: 'Sales Lead Researcher', dept: 'Sales', icon: Target, status: 'active', runs: 142, saved: '12h', lastRun: '2 min ago', trigger: 'Scheduled', description: 'Researches leads, drafts outreach emails and updates CRM entries automatically.', color: '#6366f1' },
  { id: '2', name: 'Resume Screener', dept: 'HR', icon: ClipboardList, status: 'active', runs: 89, saved: '8h', lastRun: '1 hr ago', trigger: 'Event', description: 'Screens incoming resumes against job criteria and sends interview invitations.', color: '#a78bfa' },
  { id: '3', name: 'Social Caption Writer', dept: 'Marketing', icon: PenTool, status: 'active', runs: 230, saved: '20h', lastRun: '15 min ago', trigger: 'Manual', description: 'Generates platform-specific captions and schedules social media posts.', color: '#38bdf8' },
  { id: '4', name: 'Invoice Chaser', dept: 'Finance', icon: CircleDollarSign, status: 'paused', runs: 56, saved: '6h', lastRun: '2 days ago', trigger: 'Scheduled', description: 'Flags overdue payments, sends reminder emails and escalates to managers.', color: '#34d399' },
  { id: '5', name: 'Support Ticket Triage', dept: 'Support', icon: Ticket, status: 'active', runs: 310, saved: '28h', lastRun: '5 min ago', trigger: 'Event', description: 'Classifies incoming tickets by priority, drafts replies and escalates as needed.', color: '#fb923c' },
  { id: '6', name: 'Expense Approval Flow', dept: 'Finance', icon: CheckCircle2, status: 'active', runs: 67, saved: '5h', lastRun: '30 min ago', trigger: 'Event', description: 'Routes expenses through approval hierarchy based on amount, country, priority.', color: '#f43f5e' },
];

const AgentContext = createContext();

export const AgentProvider = ({ children }) => {
  const [agents, setAgents] = useState(INITIAL_AGENTS);

  const addAgent = (agent) => {
    const newAgent = {
      id: Date.now().toString(),
      name: agent.name,
      dept: agent.dept || 'General',
      icon: agent.icon,
      status: 'active',
      runs: 0,
      saved: '0h',
      lastRun: 'Just now',
      trigger: agent.trigger || 'Manual',
      description: 'Newly generated agent based on your prompt.',
      color: '#34d399',
      ...agent
    };
    setAgents(prev => [newAgent, ...prev]);
  };

  return (
    <AgentContext.Provider value={{ agents, addAgent }}>
      {children}
    </AgentContext.Provider>
  );
};

export const useAgents = () => useContext(AgentContext);
