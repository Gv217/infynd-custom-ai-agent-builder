import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Link, Brain, Shield, Eye, EyeOff, Sun, Moon } from 'lucide-react';
import styles from './LoginPage.module.css';

const ORB_COUNT = 60;

function Particle({ style }) {
  return <div className={styles.particle} style={style} />;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { user, loginWithGoogle, loginWithMicrosoft, loginWithEmail } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [role, setRole] = useState('Head');
  const [loading, setLoading] = useState(null); // 'google' | 'microsoft' | 'email'
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  const [particles] = useState(() =>
    Array.from({ length: ORB_COUNT }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${2 + Math.random() * 4}px`,
      height: `${2 + Math.random() * 4}px`,
      opacity: theme === 'dark' ? 0.1 + Math.random() * 0.4 : 0.05 + Math.random() * 0.2,
      animationDelay: `${Math.random() * 6}s`,
      animationDuration: `${4 + Math.random() * 8}s`,
    }))
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  const handleOAuth = async (provider) => {
    setLoading(provider);
    await new Promise(r => setTimeout(r, 1600));
    if (provider === 'google') loginWithGoogle(role);
    else loginWithMicrosoft(role);
    setSuccess(true);
    setTimeout(() => navigate('/dashboard'), 1800);
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading('email');
    await new Promise(r => setTimeout(r, 1400));
    const result = loginWithEmail(email, role, password);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1800);
    } else {
      setError(result.message);
      setLoading(null);
    }
  };

  return (
    <div className={styles.root}>
      {/* BG Orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />
      <div className={styles.orb4} />

      {/* Particles */}
      <div className={styles.particles}>
        {particles.map((p, i) => <Particle key={i} style={p} />)}
      </div>

      <div className={styles.layout}>
        {/* ---- LEFT — Branding ---- */}
        <div className={styles.branding}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div className={styles.brandLogo}>
              <div className={styles.logoIcon}>
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                  <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" fill="url(#lg1)"/>
                  <path d="M16 8L22 11.5V18.5L16 22L10 18.5V11.5L16 8Z" fill="white" fillOpacity="0.25"/>
                  <circle cx="16" cy="15" r="3.5" fill="white"/>
                  <defs>
                    <linearGradient id="lg1" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#a78bfa"/>
                      <stop offset="1" stopColor="#6366f1"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className={styles.brandName}>INFYND</span>
            </div>
            <button onClick={toggleTheme} style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border2)', color: 'var(--text-secondary)', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <div className={styles.headline}>
            <h1>Build AI Agents<br /><span className="gradient-text">Without Code</span></h1>
            <p>Describe your task in plain English. Get a working AI agent deployed in seconds — no engineers needed.</p>
          </div>

          <div className={styles.featureList}>
            {[
              { icon: Zap, title: 'Instant Generation', desc: 'Describe your task, get a working agent immediately' },
              { icon: Link, title: 'Deep Integrations', desc: 'Email, Slack, CRM, Sheets, and 100+ tools' },
              { icon: Brain, title: 'Persistent Memory', desc: 'Agents remember context across every single run' },
              { icon: Shield, title: 'Enterprise Security', desc: 'RBAC, audit logs, and safety guardrails built-in' },
            ].map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className={styles.featureCard}>
                  <div className={styles.featureIcon}><Icon size={18} /></div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.stats}>
            {[['2,400+', 'Agents Built'], ['180+', 'Teams Onboarded'], ['94%', 'Time Saved']].map(([val, label]) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statVal}>{val}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ---- RIGHT — Login Card ---- */}
        <div className={styles.loginSide}>
          <div className={`${styles.card} ${success ? styles.cardSuccess : ''}`}>
            {success ? (
              <div className={styles.successView}>
                <div className={styles.successRing}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                </div>
                <h3>Authentication Successful!</h3>
                <p>Redirecting you to your workspace…</p>
                <div className={styles.progressBar}><div className={styles.progressFill} /></div>
              </div>
            ) : (
              <>
                <div className={styles.cardHeader}>
                  <div className={styles.cardLogoWrap}>
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                      <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" fill="url(#lg2)"/>
                      <circle cx="16" cy="15" r="3.5" fill="white"/>
                      <defs>
                        <linearGradient id="lg2" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#a78bfa"/>
                          <stop offset="1" stopColor="#6366f1"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <h2>Welcome back</h2>
                  <p>Sign in to your INFYND workspace</p>
                </div>

                <div className={styles.roleSelector}>
                  {['Head', 'Sales', 'HR', 'Marketing', 'Finance', 'Support'].map(r => (
                    <button
                      key={r}
                      type="button"
                      className={`${styles.roleBtn} ${role === r ? styles.roleActive : ''}`}
                      onClick={() => setRole(r)}
                    >
                      {r === 'Head' ? 'Head (Admin)' : r}
                    </button>
                  ))}
                </div>


                {/* OAuth */}
                <div className={styles.oauthGroup}>
                  <button
                    className={`${styles.oauthBtn} ${styles.googleBtn}`}
                    onClick={() => handleOAuth('google')}
                    disabled={!!loading}
                  >
                    {loading === 'google' ? <span className={styles.spinner} /> : (
                      <svg width="20" height="20" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    )}
                    <span>Continue with Google</span>
                  </button>
                  <button
                    className={`${styles.oauthBtn} ${styles.microsoftBtn}`}
                    onClick={() => handleOAuth('microsoft')}
                    disabled={!!loading}
                  >
                    {loading === 'microsoft' ? <span className={styles.spinner} /> : (
                      <svg width="20" height="20" viewBox="0 0 24 24">
                        <path d="M11.4 24H0V12.6h11.4V24z" fill="#F25022"/>
                        <path d="M24 24H12.6V12.6H24V24z" fill="#00A4EF"/>
                        <path d="M11.4 11.4H0V0h11.4v11.4z" fill="#7FBA00"/>
                        <path d="M24 11.4H12.6V0H24v11.4z" fill="#FFB900"/>
                      </svg>
                    )}
                    <span>Continue with Microsoft</span>
                  </button>
                </div>

                <div className={styles.divider}><span>or continue with email</span></div>

                <form className={styles.form} onSubmit={handleEmailSubmit}>
                  <div className={styles.formGroup}>
                    <label>Work Email</label>
                    <div className={styles.inputWrap}>
                      <svg className={styles.inputIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      <input
                        type="email" value={email} placeholder="you@company.com" required
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {error && <div style={{ color: '#ff4d4d', fontSize: '13px', textAlign: 'center', background: 'rgba(255, 77, 77, 0.1)', padding: '8px', borderRadius: '6px', border: '1px solid rgba(255, 77, 77, 0.2)' }}>{error}</div>}

                  <div className={styles.formGroup}>
                    <label>Password</label>
                    <div className={styles.inputWrap}>
                      <svg className={styles.inputIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                      <input
                        type={showPwd ? 'text' : 'password'} value={password} placeholder="••••••••" required
                        onChange={e => setPassword(e.target.value)}
                      />
                      <button type="button" className={styles.eyeBtn} onClick={() => setShowPwd(!showPwd)}>
                        {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className={styles.formMeta}>
                    <label className={styles.checkLabel}>
                      <input type="checkbox" /> <span>Remember me</span>
                    </label>
                    <a href="#">Forgot password?</a>
                  </div>
                  <button type="submit" className={styles.submitBtn} disabled={!!loading}>
                    {loading === 'email' ? <span className={styles.spinner} /> : 'Sign In'}
                  </button>
                </form>

                <p className={styles.terms}>By continuing, you agree to our <a href="#">Terms</a> & <a href="#">Privacy Policy</a></p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
