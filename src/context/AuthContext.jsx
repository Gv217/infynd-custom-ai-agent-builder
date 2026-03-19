import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

// Default admin user
const DEFAULT_USERS = [
  { email: 'admin@infynd.com', password: 'password', role: 'Head', name: 'System Admin' }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('infynd_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [allUsers, setAllUsers] = useState(() => {
    const saved = localStorage.getItem('infynd_all_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  useEffect(() => {
    localStorage.setItem('infynd_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  const loginWithGoogle = useCallback((role = 'Head') => {
    const newUser = { email: 'google-user@gmail.com', role, name: 'Google User', method: 'google' };
    setUser(newUser);
    localStorage.setItem('infynd_user', JSON.stringify(newUser));
  }, []);

  const loginWithMicrosoft = useCallback((role = 'Head') => {
    const newUser = { email: 'ms-user@outlook.com', role, name: 'Microsoft User', method: 'microsoft' };
    setUser(newUser);
    localStorage.setItem('infynd_user', JSON.stringify(newUser));
  }, []);

  const loginWithEmail = useCallback((email, role, password) => {
    // Check if user exists in our "database" (localStorage)
    const existingUser = allUsers.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      // For this mock, we'll allow login if the role matches the selection
      // OR we just force the stored role. Let's force the stored role for security.
      const userToLogin = { ...existingUser, method: 'email' };
      setUser(userToLogin);
      localStorage.setItem('infynd_user', JSON.stringify(userToLogin));
      return { success: true };
    }
    
    // For demo purposes, we also allow the default admin even if not in allUsers (though it is in DEFAULT_USERS)
    if (email === 'admin@infynd.com' && password === 'password') {
       const adminUser = { email, role: 'Head', name: 'Admin', method: 'email' };
       setUser(adminUser);
       localStorage.setItem('infynd_user', JSON.stringify(adminUser));
       return { success: true };
    }

    return { success: false, message: 'Invalid email or password' };
  }, [allUsers]);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('infynd_user');
  }, []);

  const addUser = useCallback((newUser) => {
    setAllUsers(prev => [...prev, newUser]);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loginWithGoogle, loginWithMicrosoft, loginWithEmail, logout, allUsers, addUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
