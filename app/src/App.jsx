import React, { useEffect, useState } from 'react';
import Sidebar, { NAV } from './components/Sidebar';
import Header from './components/Header';
import Overview from './pages/Overview';
import Inventory from './pages/Inventory';
import Sales from './pages/Sales';
import Operations from './pages/Operations';
import Production from './pages/Production';
import Employees from './pages/Employees';
import Approvals from './pages/Approvals';
import ActivityLog from './pages/ActivityLog';
import { APPROVALS, ROLES } from './data/demo';

const PAGES = {
  overview: Overview,
  inventory: Inventory,
  sales: Sales,
  operations: Operations,
  production: Production,
  employees: Employees,
  approvals: Approvals,
  activity: ActivityLog,
};

const readHash = () => {
  const id = window.location.hash.replace('#/', '').trim();
  return PAGES[id] ? id : 'overview';
};

export default function App() {
  const [page, setPage] = useState(readHash);
  const [site, setSite] = useState('all');
  const [role, setRole] = useState(ROLES[0].ar);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onHash = () => setPage(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (id) => {
    window.location.hash = `#/${id}`;
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const Page = PAGES[page] || Overview;
  const current = NAV.find((n) => n.id === page);

  return (
    <div className="app">
      <div className="topline" />
      <Sidebar page={page} onNavigate={navigate} approvalsCount={APPROVALS.length} />
      <div className="main">
        <Header
          page={page}
          site={site}
          onSite={setSite}
          role={role}
          onRole={setRole}
          roles={ROLES}
          query={query}
          onQuery={setQuery}
        />
        <main className="content">
          <Page onNavigate={navigate} globalQuery={query} role={role} site={site} />

          <footer className="page-foot">
            <div className="foot-brand">
              <span>EAU · النور للصناعة</span>
              <i />
              <span>{current?.ar}</span>
              <i />
              <span>v1.0</span>
            </div>
            <div className="demo-note">
              <span className="demo-tag">أرقام تجريبية للاختبار — تتغيّر في مرحلة البناء</span>
              <span>واجهة عرض غير متصلة بقاعدة بيانات حقيقية.</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
