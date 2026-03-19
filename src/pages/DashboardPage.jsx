import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Target, ClipboardList, PenTool, CircleDollarSign, Ticket, CheckCircle2, Bot, Zap, Timer, ChevronRight, Plus, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAgents } from '../context/AgentContext';
import styles from './DashboardPage.module.css';

const DEPT_COLORS = {
  Sales: '#6366f1', HR: '#a78bfa', Marketing: '#38bdf8',
  Finance: '#34d399', Support: '#fb923c',
};



export default function DashboardPage() {
  const { user } = useAuth();
  const { agents } = useAgents();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'Head';
  const initialFilter = isAdmin ? 'All' : (user?.role || 'All');
  const [filter, setFilter] = useState(initialFilter);
  const [search, setSearch] = useState('');
  const [showActivity, setShowActivity] = useState(false);

  const depts = isAdmin 
    ? ['All', ...new Set(agents.map(a => a.dept))]
    : [user?.role].filter(Boolean);
    
  const filtered = agents.filter(a =>
    (filter === 'All' || a.dept === filter) &&
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        {/* Welcome Banner */}
        <div className={styles.banner}>
          <div className={styles.bannerLeft}>
            <div className={styles.bannerGreet}>
              <span className={styles.waveIcon}>👋</span>
              <span>Good morning, <strong>{user?.name?.split(' ')[0]}</strong></span>
            </div>
            <h1 className={styles.bannerTitle}>Your AI Command Center</h1>
            <p className={styles.bannerSub}>All your agents are working autonomously to handle repetitive tasks across every team.</p>
          </div>
          {isAdmin && (
            <button className={styles.bannerCta} onClick={() => navigate('/builder')}>
              <SparklesIcon />
              <div>
                <div className={styles.ctaMain}>Build New Agent</div>
                <div className={styles.ctaSub}>Describe what you need in plain English</div>
              </div>
            </button>
          )}
        </div>



        {/* Section Header */}
        <div className={styles.sectionHeader} id="agents">
          <div>
            <h2 className={styles.sectionTitle}>Your Agents</h2>
            <p className={styles.sectionSub}>{filtered.length} agents — click any to view or manage</p>
          </div>
          <div className={styles.controls}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input placeholder="Search agents…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className={styles.filters}>
              {depts.map(d => (
                <button key={d} className={`${styles.filterBtn} ${filter === d ? styles.filterActive : ''}`}
                  onClick={() => setFilter(d)} style={filter === d ? { borderColor: DEPT_COLORS[d] || '#6366f1', color: DEPT_COLORS[d] || '#6366f1' } : {}}>
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Grid */}
        <div className={styles.grid}>
          {filtered.map((agent, i) => {
            const Icon = agent.icon;
            return (
              <div key={agent.id} className={styles.agentCard} style={{ animationDelay: `${i * 0.06}s` }}
                onClick={() => navigate(`/workflow/${agent.id}`)}>
                <div className={styles.agentCardTop}>
                  <div className={styles.agentIconWrap} style={{ background: `${agent.color}18`, border: `1px solid ${agent.color}30`, color: agent.color }}>
                    <Icon size={24} />
                  </div>
                  <div className={styles.agentMeta}>
                    <span className={styles.agentDept} style={{ color: agent.color, background: `${agent.color}15` }}>{agent.dept}</span>
                    <span className={`${styles.agentStatus} ${agent.status === 'active' ? styles.statusActive : styles.statusPaused}`}>
                      <span className={styles.statusDot} />
                      {agent.status === 'active' ? 'Active' : 'Paused'}
                    </span>
                  </div>
                </div>
                <h3 className={styles.agentName}>{agent.name}</h3>
                <p className={styles.agentDesc}>{agent.description}</p>
                <div className={styles.agentStats}>
                  <div className={styles.agentStat}><span className={styles.agentStatVal}>{agent.runs}</span><span className={styles.agentStatLbl}>Runs</span></div>
                  <div className={styles.agentStat}><span className={styles.agentStatVal}>{agent.saved}</span><span className={styles.agentStatLbl}>Saved</span></div>
                  <div className={styles.agentStat}><span className={styles.agentStatVal}>{agent.trigger}</span><span className={styles.agentStatLbl}>Trigger</span></div>
                </div>
                <div className={styles.agentFooter}>
                  <span className={styles.lastRun}>Last run: {agent.lastRun}</span>
                  <span className={styles.viewBtn}>View <ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginLeft: '2px'}}/></span>
                </div>
              </div>
            );
          })}

          {/* Add New Agent card */}
          {isAdmin && (
            <div className={`${styles.agentCard} ${styles.addCard}`} onClick={() => navigate('/builder')}>
              <div className={styles.addInner}>
                <div className={styles.addIcon}><Plus size={36} /></div>
                <h3>Create New Agent</h3>
                <p>Describe what you need in plain English and we'll build it</p>
              </div>
            </div>
          )}
        </div>

      </main>

      {/* Floating Activity Widget */}
      <div className={styles.floatingWidget}>
        {showActivity && (
          <div className={styles.activityPopup}>
            <div className={styles.activityHeader}>
              <h3 className={styles.activityTitle}>Recent Activity</h3>
            </div>
            <div className={styles.activityList}>
              {[
                { agent: 'Support Ticket Triage', agentId: '5', event: 'Processed 14 new tickets and drafted replies', time: '5 min ago', color: '#fb923c', icon: Ticket },
                { agent: 'Social Caption Writer', agentId: '3', event: 'Generated 3 captions and scheduled to LinkedIn & Twitter', time: '15 min ago', color: '#38bdf8', icon: PenTool },
                { agent: 'Expense Approval Flow', agentId: '6', event: 'Routed $2,400 expense to Finance Review — awaiting CEO approval', time: '30 min ago', color: '#f43f5e', icon: CheckCircle2 },
                { agent: 'Sales Lead Researcher', agentId: '1', event: 'Researched 8 new leads and updated Salesforce CRM', time: '2 min ago', color: '#6366f1', icon: Target },
                { agent: 'Resume Screener', agentId: '2', event: 'Screened 12 applicants — 3 shortlisted for DevOps role', time: '1 hr ago', color: '#a78bfa', icon: ClipboardList },
              ].map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className={styles.activityItem} onClick={() => navigate(`/workflow/${a.agentId}`)}>
                    <div className={styles.activityDot} style={{ background: a.color }} />
                    <span className={styles.activityIcon} style={{ color: a.color }}><Icon size={16} /></span>
                    <div className={styles.activityContent}>
                      <span className={styles.activityAgent} style={{ color: a.color }}>{a.agent}</span>
                      <span className={styles.activityEvent}>{a.event}</span>
                    </div>
                    <span className={styles.activityTime}>{a.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <button 
          className={styles.widgetBtn} 
          onClick={() => setShowActivity(!showActivity)}
          style={{ background: showActivity ? 'var(--primary-dark)' : 'linear-gradient(135deg, var(--primary), var(--accent))' }}
        >
          <Zap size={24} />
        </button>
      </div>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.ctaIcon}>
      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}
