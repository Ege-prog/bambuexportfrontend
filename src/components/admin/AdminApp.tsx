import { useState, useEffect } from 'react';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import { clearAuth } from '../../lib/adminApi';
import { Language } from '../../types';

export interface AdminInfo {
  id: number;
  email: string;
  fullName: string;
  role: string;
}

const LANG_KEY = 'bambu_admin_content_lang';

export default function AdminApp() {
  // The private admin tool shares index.html with the public site — keep it
  // out of search results even for crawlers that ignore robots.txt.
  useEffect(() => {
    document.title = 'Admin | Bambu Export';
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
  }, []);

  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('bambu_admin_token')
  );
  const [adminInfo, setAdminInfo] = useState<AdminInfo | null>(() => {
    const saved = localStorage.getItem('bambu_admin_info');
    return saved ? JSON.parse(saved) : null;
  });
  const [lang, setLangState] = useState<Language>(
    () => (localStorage.getItem(LANG_KEY) as Language) || 'en'
  );

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem(LANG_KEY, l);
  };

  const handleLoginSuccess = (accessToken: string, refresh: string, info: AdminInfo) => {
    localStorage.setItem('bambu_admin_token', accessToken);
    localStorage.setItem('bambu_admin_refresh', refresh);
    localStorage.setItem('bambu_admin_info', JSON.stringify(info));
    setToken(accessToken);
    setAdminInfo(info);
  };

  const handleLogout = async () => {
    try {
      const accessToken = localStorage.getItem('bambu_admin_token');
      const refreshToken = localStorage.getItem('bambu_admin_refresh');
      if (accessToken && refreshToken) {
        await fetch('/api/admin/auth/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
          body: JSON.stringify({ refreshToken }),
        });
      }
    } catch {
      // best-effort logout
    }
    clearAuth();
    setToken(null);
    setAdminInfo(null);
  };

  if (!token || !adminInfo) {
    return <AdminLogin onSuccess={handleLoginSuccess} lang={lang} setLang={setLang} />;
  }

  return <AdminDashboard adminInfo={adminInfo} onLogout={handleLogout} lang={lang} setLang={setLang} />;
}
