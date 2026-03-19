import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgents } from '../context/AgentContext';
import { ClipboardList, CircleDollarSign, PenTool, Ticket, Bot, CheckCircle2, Sparkles, Brain, Link, Rocket, Zap, Eye } from 'lucide-react';
import Navbar from '../components/Navbar';
import styles from './AgentBuilderPage.module.css';

const SUGGESTIONS = [
  'Screen resumes for a DevOps engineer role and send shortlisted candidates to HR via Slack',
  'Research new sales leads from LinkedIn, draft outreach emails, and update Salesforce CRM',
  'Monitor support tickets, classify by priority, and auto-reply to common questions',
  'Chase overdue invoices, send reminders every 3 days, and escalate to finance manager',
  'Write weekly social media captions for LinkedIn, Instagram, and Twitter, then schedule them',
];

const STAGES = ['Understanding', 'Designing Steps', 'Configuring Tools', 'Setting Triggers', 'Ready!'];

const generateWorkflow = (prompt) => {
  const lower = prompt.toLowerCase();
  if (lower.includes('resume') || lower.includes('hr')) return {
    name: 'Resume Screener Agent', dept: 'HR', icon: ClipboardList,
    steps: ['Parse incoming email attachments', 'Extract candidate data with AI', 'Score against job criteria', 'Send shortlist to HR via Slack', 'Send rejection email to others'],
    tools: ['Gmail', 'Slack', 'Google Sheets'],
    trigger: 'Email received',
  };
  if (lower.includes('invoice') || lower.includes('payment') || lower.includes('finance')) return {
    name: 'Invoice Chaser Agent', dept: 'Finance', icon: CircleDollarSign,
    steps: ['Pull overdue invoices from system', 'Draft personalized reminder email', 'Send to client email', 'Wait 3 days & repeat', 'Escalate to Finance Manager if unpaid 2 weeks'],
    tools: ['Gmail', 'Xero/QuickBooks', 'Slack'],
    trigger: 'Daily schedule (9am)',
  };
  if (lower.includes('social') || lower.includes('caption') || lower.includes('marketing')) return {
    name: 'Social Caption Agent', dept: 'Marketing', icon: PenTool,
    steps: ['Gather weekly content brief from Notion', 'Generate platform-specific captions with AI', 'Get manager approval via Slack', 'Schedule to LinkedIn, Instagram & Twitter'],
    tools: ['Notion', 'Slack', 'Buffer'],
    trigger: 'Every Monday 8am',
  };
  if (lower.includes('ticket') || lower.includes('support')) return {
    name: 'Support Triage Agent', dept: 'Support', icon: Ticket,
    steps: ['Monitor incoming email/Zendesk tickets', 'Classify by type & priority (AI)', 'Draft reply using knowledge base', 'Auto-send for Low priority', 'Escalate High priority to human agent'],
    tools: ['Zendesk', 'Gmail', 'Slack'],
    trigger: 'New ticket received',
  };
  return {
    name: 'Custom AI Agent', dept: 'General', icon: Bot,
    steps: ['Receive trigger event', 'Process input data with AI', 'Execute primary task', 'Send notifications via Slack', 'Log results to spreadsheet'],
    tools: ['Gmail', 'Slack', 'Google Sheets'],
    trigger: 'Manual / Scheduled',
  };
};

export default function AgentBuilderPage() {
  const navigate = useNavigate();
  const { addAgent } = useAgents();
  const [prompt, setPrompt] = useState('');
  const [building, setBuilding] = useState(false);
  const [stage, setStage] = useState(-1);
  const [result, setResult] = useState(null);
  const [deployed, setDeployed] = useState(false);
  const textareaRef = useRef(null);

  const buildAgent = async () => {
    if (!prompt.trim()) return;
    setBuilding(true);
    setResult(null);
    setDeployed(false);

    for (let i = 0; i < STAGES.length; i++) {
      setStage(i);
      await new Promise(r => setTimeout(r, 900 + Math.random() * 400));
    }

    setResult(generateWorkflow(prompt));
    setBuilding(false);
    setStage(-1);
  };

  const handleDeploy = async () => {
    setDeployed(true);
    addAgent(result);
    await new Promise(r => setTimeout(r, 1200));
    navigate('/dashboard');
  };

  const handleSuggestion = (s) => {
    setPrompt(s);
    textareaRef.current?.focus();
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        {!result ? (
          <div className={styles.builderView}>
            {/* Hero */}
            <div className={styles.hero}>
              <div className={styles.heroBadge}>✦ AI Agent Builder</div>
              <h1 className={styles.heroTitle}>
                Describe your task.<br />
                <span className="gradient-text">We'll build the agent.</span>
              </h1>
              <p className={styles.heroSub}>
                Write what you need in plain English — no coding, no configuration. INFYND understands your intent and creates a fully functional, deployable agent in seconds.
              </p>
            </div>

            {/* Input box */}
            <div className={styles.inputCard}>
              <div className={styles.inputHeader}>
                <div className={styles.inputAvatar}>
                  <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                    <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" fill="url(#bdrLg)"/>
                    <circle cx="16" cy="15" r="3.5" fill="white"/>
                    <defs><linearGradient id="bdrLg" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse"><stop stopColor="#a78bfa"/><stop offset="1" stopColor="#6366f1"/></linearGradient></defs>
                  </svg>
                </div>
                <span className={styles.inputLabel}>Tell me what your agent should do</span>
              </div>
              <textarea
                ref={textareaRef}
                className={styles.promptInput}
                placeholder="e.g., Screen incoming resumes for a DevOps role, score them against our criteria, and send the top 3 shortlisted candidates to the HR team on Slack every morning..."
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                rows={5}
              />
              <div className={styles.inputFooter}>
                <span className={styles.charCount}>{prompt.length} characters</span>
                <button
                  className={styles.buildBtn}
                  onClick={buildAgent}
                  disabled={!prompt.trim() || building}
                >
                  {building ? (
                    <>
                      <span className={styles.spinner} />
                      Building…
                    </>
                  ) : (
                    <>✦ Build My Agent</>
                  )}
                </button>
              </div>

              {/* Build progress */}
              {building && (
                <div className={styles.buildProgress}>
                  {STAGES.map((s, i) => (
                    <div key={s} className={`${styles.stageItem} ${i < stage ? styles.stageDone : ''} ${i === stage ? styles.stageActive : ''}`}>
                      <div className={styles.stageIcon}>
                        {i < stage ? '✓' : i === stage ? <span className={styles.stagePulse} /> : (i + 1)}
                      </div>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className={styles.suggestions}>
              <p className={styles.suggestLabel}>Try one of these examples:</p>
              <div className={styles.suggestGrid}>
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} className={styles.suggestCard} onClick={() => handleSuggestion(s)}>
                    <span className={styles.suggestArrow}>→</span>
                    <span>{s}</span>
                  </button>
                ))}
              </div>
            </div>


          </div>
        ) : (
          /* ==== Result View ==== */
          <div className={styles.resultView}>
            <div className={styles.resultHeader}>
              <div className={styles.resultBadge}><CheckCircle2 size={16} /> Agent Ready</div>
              <h2 className={styles.resultTitle} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                {<result.icon size={32} color="var(--primary-light)" />} {result.name}
              </h2>
              <p className={styles.resultSub}>Your agent has been generated based on your prompt. Review and deploy.</p>
            </div>

            <div className={styles.resultGrid}>
              {/* Workflow steps */}
              <div className={styles.resultCard}>
                <h3>Generated Workflow Steps</h3>
                <div className={styles.resultSteps}>
                  {result.steps.map((step, i) => (
                    <div key={i} className={styles.resultStep}>
                      <div className={styles.resultStepNum}>{i + 1}</div>
                      {i < result.steps.length - 1 && <div className={styles.resultStepLine} />}
                      <div className={styles.resultStepContent}>{step}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Config */}
              <div className={styles.configCol}>
                <div className={styles.resultCard}>
                  <h3>Department</h3>
                  <div className={styles.deptChip}>{result.dept}</div>
                </div>
                <div className={styles.resultCard}>
                  <h3>Trigger</h3>
                  <div className={styles.triggerChip} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Zap size={14} /> {result.trigger}
                  </div>
                </div>
                <div className={styles.resultCard}>
                  <h3>Connected Tools</h3>
                  <div className={styles.toolsList}>
                    {result.tools.map(t => (
                      <div key={t} className={styles.toolChip} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <Link size={14} /> {t}
                      </div>
                    ))}
                    <button className={styles.addToolBtn}>+ Add Tool</button>
                  </div>
                </div>
                <div className={styles.resultCard}>
                  <h3>Your Prompt</h3>
                  <p className={styles.promptDisplay}>{prompt}</p>
                </div>
              </div>
            </div>

            <div className={styles.resultActions}>
              <button className={styles.editResultBtn} onClick={() => { setResult(null); setBuilding(false); }}>
                ← Edit Prompt
              </button>
              <button className={styles.testBtn} onClick={() => navigate('/workflow/1')}>
                <Eye size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} /> View Full Workflow
              </button>
              <button className={styles.deployBtn} onClick={handleDeploy} disabled={deployed}>
                {deployed ? <><span className={styles.spinner} /> Deploying…</> : <><Rocket size={18} /> Deploy Agent</>}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
