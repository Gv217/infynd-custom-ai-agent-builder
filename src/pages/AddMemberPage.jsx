import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { User, Mail, Shield, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import styles from './AddMemberPage.module.css';

export default function AddMemberPage() {
  const navigate = useNavigate();
  const { addUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Sales'
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser({
      ...formData,
      id: Date.now(),
      status: 'Active'
    });
    setSuccess(true);
    setTimeout(() => navigate('/settings/team'), 2000);
  };

  if (success) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.container}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>
              <CheckCircle2 size={48} color="var(--accent3)" />
            </div>
            <h2>Member Added Successfully</h2>
            <p>User <strong>{formData.name}</strong> has been created with the <strong>{formData.role}</strong> role.</p>
            <p className={styles.redirectText}>Redirecting to team settings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.header}>
          <button className={styles.backBtn} onClick={() => navigate('/settings/team')}>
            <ArrowLeft size={18} />
            Back to Team
          </button>
          <h1>Add New Member</h1>
          <p>Create a new account and assign a role for your team member.</p>
        </div>

        <div className={styles.card}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label><User size={14} /> Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label><Mail size={14} /> Work Email</label>
              <input 
                type="email" 
                placeholder="john@infynd.com" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label><Lock size={14} /> Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label><Shield size={14} /> Assign Role</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                className={styles.select}
              >
                <option value="Head">Head (Admin)</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Support">Support</option>
              </select>
              <p className={styles.helpText}>Role determines the level of access and visibility within INFYND.</p>
            </div>

            <div className={styles.actions}>
              <button type="button" className={styles.cancelBtn} onClick={() => navigate('/settings/team')}>
                Cancel
              </button>
              <button type="submit" className={styles.submitBtn}>
                Create Member
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
