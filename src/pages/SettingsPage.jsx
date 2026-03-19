import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { User, Users, Key, CreditCard, Copy, Plus, Mail, Shield, UserPlus, X } from 'lucide-react';
import styles from './SettingsPage.module.css';

const TABS = [
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'team', label: 'Team Settings', icon: Users },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { tab } = useParams();
  const navigate = useNavigate();
  const currentTab = tab || 'profile';

  const visibleTabs = TABS.filter(t => {
    if (t.id === 'team' && user?.role !== 'Head') return false;
    return true;
  });

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Settings</h2>
          <nav className={styles.navConfig}>
            {visibleTabs.map(t => {
              const Icon = t.icon;
              return (
                <button 
                  key={t.id} 
                  className={`${styles.tabBtn} ${currentTab === t.id ? styles.activeTab : ''}`}
                  onClick={() => navigate(`/settings/${t.id}`)}
                >
                  <Icon size={18} className={styles.tabIcon} />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </aside>
        
        <main className={styles.content}>
           <div className={styles.card}>
             {currentTab === 'profile' && <ProfileForm />}
             {currentTab === 'team' && <TeamForm />}
             {currentTab === 'api' && <ApiForm />}
             {currentTab === 'billing' && <BillingForm />}
           </div>
        </main>
      </div>
    </div>
  );
}

function ProfileForm() {
  return (
    <>
      <h3>Profile Overview</h3>
      <p>Update your personal information and preferences.</p>
      <div className={styles.formGroup}>
        <label>Full Name</label>
        <input defaultValue="Alex Johnson" />
      </div>
      <div className={styles.formGroup}>
        <label>Email Address</label>
        <input defaultValue="alex.johnson@company.com" disabled />
      </div>
      <button className={styles.saveBtn}>Save Changes</button>
    </>
  );
}

function TeamForm() {
  const { allUsers } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h3>Team Members</h3>
          <p>Manage who has access to your workspace and their roles.</p>
        </div>
        <button className={styles.saveBtn} onClick={() => navigate('/add-member')}>
          <UserPlus size={16} style={{ marginRight: '6px' }} /> Invite Member
        </button>
      </div>



      <table className={styles.dataTable}>
        <thead><tr><th>Member</th><th>Role</th><th>Status</th></tr></thead>
        <tbody>
          {allUsers.map(m => (
            <tr key={m.id || m.email}>
              <td>{m.name} <br/><span className={styles.subtext}>{m.email}</span></td>
              <td>{m.role}</td>
              <td><span className={styles.statusActive}>{m.status || 'Active'}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function ApiForm() {
  return (
    <>
      <h3>API Keys</h3>
      <p>Use these keys to authenticate API requests from your backend.</p>
      <table className={styles.dataTable}>
        <thead><tr><th>Name</th><th>Key</th><th>Created</th></tr></thead>
        <tbody>
          <tr>
            <td>Production Key</td>
            <td><span className={styles.keyReveal}>sk_prod_********************</span> <Copy size={14} className={styles.actionIcon} /></td>
            <td>Oct 12, 2025</td>
          </tr>
          <tr>
            <td>Development Key</td>
            <td><span className={styles.keyReveal}>sk_test_********************</span> <Copy size={14} className={styles.actionIcon} /></td>
            <td>Oct 10, 2025</td>
          </tr>
        </tbody>
      </table>
      <button className={styles.saveBtn}>Generate New Key</button>
    </>
  );
}

function BillingForm() {
  return (
    <>
      <h3>Billing Overview</h3>
      <p>Manage your subscription plan and payment methods.</p>
      <div className={styles.planBox}>
        <div className={styles.planInfo}>
          <h4>Pro Plan</h4>
          <p>$49 / month</p>
        </div>
        <span className={styles.currentBadge}>Current Plan</span>
      </div>
      <div className={styles.methodBox}>
        <CreditCard size={20} color="var(--primary-light)" />
        <div>
          <h4>Visa ending in 4242</h4>
          <p>Expires 12/26</p>
        </div>
      </div>
      <button className={styles.saveBtn} style={{ background: 'var(--bg-hover)', color: 'var(--text-primary)' }}>Update Payment Method</button>
    </>
  );
}
