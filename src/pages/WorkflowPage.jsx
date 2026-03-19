import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Settings, MessageCircle, Send, Upload, Edit2, Trash2, Mail, MessageSquare, Cloud, BarChart2, CheckCircle2, Bot } from 'lucide-react';
import Navbar from '../components/Navbar';
import styles from './WorkflowPage.module.css';

const WORKFLOWS = {
  '1': {
    name: 'Sales Lead Researcher', version: 3, status: 'active', dept: 'Sales',
    inputSchema: [
      { field: 'lead_email', type: 'string', required: true, note: 'Target lead email address' },
      { field: 'company', type: 'string', required: true, note: 'Company to research' },
      { field: 'priority', type: 'string', required: false, options: ['High','Medium','Low'], note: '(High|Medium|Low)' },
    ],
    steps: [
      { id: 's1', name: 'Research Lead', type: 'task', assignee: 'researcher.agent@internal', note: 'Scrapes LinkedIn + website' },
      { id: 's2', name: 'Draft Outreach Email', type: 'task', assignee: 'copywriter.agent@internal', note: 'Generates personalized email' },
      { id: 's3', name: 'Manager Review', type: 'approval', assignee: 'manager.role12@gmail.com', note: 'Human approval step' },
      { id: 's4', name: 'Update CRM', type: 'task', assignee: 'crm.service@salesforce', note: 'Writes to Salesforce' },
      { id: 's5', name: 'Send Email', type: 'task', assignee: null, note: 'Via Gmail API' },
    ],
    rules: [
      { priority: 'High', condition: 'priority == "High"', nextStep: 'Manager Review', color: '#f43f5e' },
      { priority: 'Medium', condition: 'priority == "Medium"', nextStep: 'Draft Outreach Email', color: '#fb923c' },
    ],
  },
  '6': {
    name: 'Expense Approval Flow', version: 3, status: 'pending', dept: 'Finance',
    inputSchema: [
      { field: 'amount', type: 'number', required: true, note: '' },
      { field: 'country', type: 'string', required: true, options: ['US','UK','IN','DE','FR','JP'], note: '(US|UK|IN|DE|FR|JP)' },
      { field: 'priority', type: 'string', required: true, options: ['High','Medium','Low'], note: '(High|Medium|Low)' },
      { field: 'department', type: 'string', required: false, options: ['Engineering','Sales','Marketing','HR','Finance'], note: '(optional)' },
    ],
    steps: [
      { id: 's1', name: 'Manager Approval', type: 'approval', assignee: 'manager.role12@gmail.com', note: '' },
      { id: 's2', name: 'Finance Review', type: 'approval', assignee: 'finance@example.com', note: '' },
      { id: 's3', name: 'CEO Approval', type: 'approval', assignee: 'ceo@example.com', note: '' },
      { id: 's4', name: 'Task Rejection', type: 'task', assignee: null, note: 'no assignee' },
    ],
    rules: [
      { priority: 'High', condition: 'amount > $500', nextStep: 'CEO Approval', color: '#f43f5e' },
      { priority: 'Medium', condition: 'amount <= $500', nextStep: 'Finance Review', color: '#fb923c' },
      { priority: 'Low', condition: 'country != "US"', nextStep: 'Manager Approval', color: '#34d399' },
    ],
  },
};

const STEP_TYPES = ['approval', 'task', 'email', 'slack', 'condition'];
const TYPE_COLORS = { approval: '#6366f1', task: '#38bdf8', email: '#34d399', slack: '#a78bfa', condition: '#fb923c' };

const INITIAL_MESSAGES = [
  { role: 'assistant', text: "Hello! I'm your Workflow Assistant. I've loaded the **Expense Approval Flow** agent.\n\nYou can ask me to:\n- Add or remove steps\n- Change approval logic\n- Modify input fields\n- Explain how it works\n\nWhat would you like to do?" },
];

const AUTO_REPLIES = {
  'add': "I'll add a new step to the workflow. What should the step be called and what type — approval, task, or email?",
  'remove': "Sure! Which step would you like to remove? Give me the step name.",
  'change': "Got it! Tell me what you'd like to change and I'll update the workflow structure.",
  'explain': "This workflow automates expense approvals. When an expense is submitted, it routes through Manager → Finance → CEO based on the amount and priority. All approvals are tracked and the final status is recorded.",
  'rule': "I can add or modify routing rules. For example: 'If amount > $1000, route directly to CEO'. What rule would you like?",
  'step': "I'll add that step. Where should it be positioned in the flow — before or after which existing step?",
  default: "I understand your request. I'm analyzing the workflow structure and will make the necessary adjustments. Could you provide a bit more detail about what you need?",
};

function getReply(msg) {
  const lower = msg.toLowerCase();
  for (const key of Object.keys(AUTO_REPLIES)) {
    if (key !== 'default' && lower.includes(key)) return AUTO_REPLIES[key];
  }
  return AUTO_REPLIES.default;
}

export default function WorkflowPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const wf = WORKFLOWS[id] || WORKFLOWS['6'];
  const [workflow, setWorkflow] = useState(wf);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [editingStep, setEditingStep] = useState(null);
  const [newStepName, setNewStepName] = useState('');
  const [newStepType, setNewStepType] = useState('approval');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(m => [...m, { role: 'user', text: userMsg }]);
    setTyping(true);
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 600));
    setTyping(false);
    setMessages(m => [...m, { role: 'assistant', text: getReply(userMsg) }]);
  };

  const handleKey = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

  const addStep = () => {
    if (!newStepName.trim()) return;
    setWorkflow(w => ({ ...w, steps: [...w.steps, { id: `s${Date.now()}`, name: newStepName.trim(), type: newStepType, assignee: null, note: '' }] }));
    setNewStepName('');
  };

  const deleteStep = (sid) => setWorkflow(w => ({ ...w, steps: w.steps.filter(s => s.id !== sid) }));

  const statusColors = { active: '#34d399', pending: '#fb923c', paused: '#6b7280', draft: '#a78bfa' };

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.layout}>
        {/* ==== LEFT — Chat Panel ==== */}
        <aside className={styles.chatPanel}>
          <div className={styles.chatHeader}>
            <div className={styles.chatHeaderIcon}>
              <MessageCircle size={20} color="var(--primary-light)" />
            </div>
            <div>
              <h3>Chat with Assistant</h3>
              <span className={styles.chatOnline}><span />Online</span>
            </div>
          </div>

          <div className={styles.chatMessages}>
            {messages.map((msg, i) => (
              <div key={i} className={`${styles.msg} ${msg.role === 'user' ? styles.msgUser : styles.msgBot}`}>
                {msg.role === 'assistant' && (
                  <div className={styles.botAvatar}>
                    <Bot size={18} color="white" />
                  </div>
                )}
                <div className={styles.msgBubble}>
                  {msg.text.split('\n').map((line, j) => (
                    <span key={j}>{line.replace(/\*\*(.*?)\*\*/g, '$1')}<br/></span>
                  ))}
                </div>
              </div>
            ))}
            {typing && (
              <div className={`${styles.msg} ${styles.msgBot}`}>
                <div className={styles.botAvatar}><Bot size={18} color="white" /></div>
                <div className={`${styles.msgBubble} ${styles.typingBubble}`}>
                  <span className={styles.dot1} />
                  <span className={styles.dot2} />
                  <span className={styles.dot3} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className={styles.chatInputRow}>
            <textarea
              className={styles.chatInput}
              placeholder="Ask to create a workflow…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
            />
            <button className={styles.sendBtn} onClick={sendMessage} disabled={!input.trim()}>
              <Send size={16} />
            </button>
          </div>
        </aside>

        {/* ==== RIGHT — Workflow Detail ==== */}
        <main className={styles.workflowPanel}>
          {/* Top bar */}
          <div className={styles.wfTopBar}>
            <div className={styles.wfTopLeft}>
              <button className={styles.backBtn} onClick={() => navigate('/dashboard')}>
                ← Back to list
              </button>
              <div className={styles.wfTitle}>
                <span className={styles.wfTitleIcon}><Settings size={22} color="var(--text-primary)" /></span>
                <h2>Workflow: {workflow.name}</h2>
              </div>
            </div>
            <div className={styles.wfTopActions}>
              <div className={styles.versionBadge}>Version {workflow.version}</div>
              <button className={styles.actionBtn} style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                <Upload size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} /> Submit for Approval
              </button>
              <button className={styles.actionBtn} style={{ background: 'linear-gradient(135deg,#0ea5e9,#0284c7)' }}>
                <Edit2 size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} /> Edit
              </button>
              <button className={styles.actionBtn} style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)' }}>
                <Trash2 size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} /> Delete
              </button>
            </div>
          </div>

          {/* Status bar */}
          <div className={styles.statusBar}>
            <span>Status:</span>
            <span className={styles.statusChip} style={{ color: statusColors[workflow.status], background: `${statusColors[workflow.status]}18`, border: `1px solid ${statusColors[workflow.status]}30` }}>
              <span className={styles.statusDot} style={{ background: statusColors[workflow.status] }} />
              {workflow.status}
            </span>
          </div>

          <div className={styles.wfBody}>
            {/* Input Schema */}
            <section className={styles.section}>
              <h3 className={styles.secTitle}>Input Schema:</h3>
              <div className={styles.schemaList}>
                {workflow.inputSchema.map(f => (
                  <div key={f.field} className={styles.schemaRow}>
                    <span className={styles.schemaBullet}>-</span>
                    <span className={styles.schemaField}>{f.field}:</span>
                    <span className={styles.schemaType}>{f.type}</span>
                    {f.required && <span className={styles.schemaRequired}>(required)</span>}
                    {f.note && <span className={styles.schemaNote}>{f.note}</span>}
                  </div>
                ))}
              </div>
            </section>

            {/* Steps */}
            <section className={styles.section}>
              <div className={styles.secHeader}>
                <h3 className={styles.secTitle}>Steps:</h3>
                <div className={styles.addStepRow}>
                  <input
                    className={styles.stepInput}
                    placeholder="Step name"
                    value={newStepName}
                    onChange={e => setNewStepName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addStep()}
                  />
                  <select className={styles.stepSelect} value={newStepType} onChange={e => setNewStepType(e.target.value)}>
                    {STEP_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
                  </select>
                  <button className={styles.addStepBtn} onClick={addStep}>+ Add</button>
                </div>
              </div>

              <div className={styles.stepsList}>
                {workflow.steps.map((step, i) => (
                  <div key={step.id} className={styles.stepRow}>
                    <div className={styles.stepNumber}>{i + 1}</div>
                    <div className={styles.stepConnector} />
                    <div className={styles.stepContent}>
                      <span className={styles.stepName}>{step.name}</span>
                      <span className={styles.stepType} style={{ color: TYPE_COLORS[step.type], background: `${TYPE_COLORS[step.type]}12`, border: `1px solid ${TYPE_COLORS[step.type]}25` }}>{step.type}</span>
                      {step.assignee && (
                        <span className={styles.stepAssignee}>→ {step.assignee}</span>
                      )}
                      {step.note && <span className={styles.stepNote}>({step.note})</span>}
                    </div>
                    <div className={styles.stepActions}>
                      <button className={styles.stepEditBtn}>Edit</button>
                      <button className={styles.stepDelBtn} onClick={() => deleteStep(step.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Rules */}
            <section className={styles.section}>
              <h3 className={styles.secTitle}>Rules:</h3>
              <div className={styles.rulesTable}>
                <div className={styles.ruleHeader}>
                  <span>Priority</span>
                  <span>Condition</span>
                  <span>Next Step</span>
                  <span />
                </div>
                {workflow.rules.map((rule, i) => (
                  <div key={i} className={styles.ruleRow}>
                    <span className={styles.rulePriority} style={{ color: rule.color, background: `${rule.color}12` }}>{rule.priority}</span>
                    <span className={styles.ruleCondition}>{rule.condition}</span>
                    <span className={styles.ruleNext}>→ {rule.nextStep}</span>
                    <div className={styles.ruleActions}>
                      <button className={styles.stepEditBtn}>Edit</button>
                      <button className={styles.stepDelBtn}>Delete</button>
                    </div>
                  </div>
                ))}
                <button className={styles.addRuleBtn}>+ Add Rule</button>
              </div>
            </section>

            {/* Integrations */}
            <section className={styles.section}>
              <h3 className={styles.secTitle}>Integrations:</h3>
              <div className={styles.integrations}>
                {[
                  { name: 'Gmail', icon: Mail, status: 'connected', color: '#34d399' },
                  { name: 'Slack', icon: MessageSquare, status: 'connected', color: '#34d399' },
                  { name: 'Salesforce', icon: Cloud, status: 'connected', color: '#34d399' },
                  { name: 'Google Sheets', icon: BarChart2, status: 'disconnected', color: '#6b7280' },
                ].map(int => {
                  const Icon = int.icon;
                  return (
                    <div key={int.name} className={styles.integrationChip}>
                      <span style={{ display: 'flex', alignItems: 'center' }}><Icon size={16} /></span>
                      <span className={styles.intName}>{int.name}</span>
                      <span className={styles.intStatus} style={{ color: int.color }}>● {int.status}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      </div>

    </div>
  );
}
