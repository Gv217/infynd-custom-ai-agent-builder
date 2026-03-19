import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Bot, Sparkles, Sun, Moon, ChevronDown, CheckCircle2, Plus } from 'lucide-react';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'My Agents', path: '/dashboard#agents', icon: Bot },
  { label: 'Builder', path: '/builder', icon: Sparkles },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.navLeft}>
        <div className={styles.logo} onClick={() => navigate('/dashboard')}>
          <div className={styles.logoIcon}>
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" fill="url(#navLg)"/>
              <circle cx="16" cy="15" r="3.5" fill="white"/>
              <defs>
                <linearGradient id="navLg" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a78bfa" /><stop offset="1" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span><b>INFYND</b></span>
        </div>

        <div className={styles.navLinks}>
          {NAV_ITEMS.map(item => {
            if (item.label === 'Builder' && user?.role !== 'Head') return null;
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`${styles.navLink} ${location.pathname === item.path.split('#')[0] && item.label !== 'My Agents' ? styles.active : ''}`}
                onClick={() => {
                  navigate(item.path);
                  if (item.path.includes('#')) {
                    setTimeout(() => {
                      const id = item.path.split('#')[1];
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  } else if (item.path === '/dashboard') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                <Icon size={16} className={styles.navIcon} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.navRight}>
        <div className={styles.badge}>
          <CheckCircle2 size={14} className={styles.badgeIcon} />
          All Systems Operational
        </div>

        <button className={styles.themeToggle} onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {user?.role === 'Head' && (
          <button className={styles.newAgentBtn} onClick={() => navigate('/builder')}>
            <span>+</span> New Agent
          </button>
        )}

        <div className={styles.userMenu} onClick={() => setMenuOpen(!menuOpen)}>
          <div className={styles.avatar}>{user?.avatar}</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.name}</span>
            <span className={styles.userRole}>{user?.role}</span>
          </div>
          <ChevronDown size={14} className={styles.chevron} />
          
          {menuOpen && (
            <div className={styles.dropdown}>
              <div className={styles.dropUser}>
                <div className={styles.dropAvatar}>{user?.avatar}</div>
                <div>
                  <div className={styles.dropName}>{user?.name}</div>
                  <div className={styles.dropEmail}>{user?.email}</div>
                </div>
              </div>
              <div className={styles.dropDivider} />
              {['Profile Settings', 'Team Settings', 'API Keys', 'Billing'].filter(item => {
                if (item === 'Team Settings' && user?.role !== 'Head') return false;
                return true;
              }).map(item => {
                const mapPath = {
                  'Profile Settings': 'profile',
                  'Team Settings': 'team',
                  'API Keys': 'api',
                  'Billing': 'billing'
                };
                return (
                  <button 
                    key={item} 
                    className={styles.dropItem}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpen(false);
                      navigate(`/settings/${mapPath[item]}`);
                    }}
                  >
                    {item}
                  </button>
                );
              })}
              {user?.role === 'Head' && (
                <button 
                  className={`${styles.dropItem} ${styles.dropHighlight}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    navigate('/add-member');
                  }}
                >
                  <Plus size={14} style={{ marginRight: '8px' }} />
                  Add New Member
                </button>
              )}
              <div className={styles.dropDivider} />
              <button className={`${styles.dropItem} ${styles.dropLogout}`} onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
