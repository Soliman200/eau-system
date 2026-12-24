import React from 'react';
import { Bell, Search } from 'lucide-react';
import { SITES } from '../data/demo';
import { NAV } from './Sidebar';

export default function Header({ page, site, onSite, role, onRole, roles, query, onQuery }) {
  const current = NAV.find((n) => n.id === page);
  return (
    <header className="topbar">
      <div className="crumbs">
        <b>EAU</b>
        <span className="sep">/</span>
        <span className="en" style={{ letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 9.5, color: 'var(--green)' }}>
          {current?.en}
        </span>
        <span className="sep">/</span>
        <span>{current?.ar}</span>
      </div>

      <div className="topbar-spacer" />

      <label className="field search">
        <Search size={14} />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="بحث سريع…"
          aria-label="بحث سريع"
        />
      </label>

      <label className="field">
        <select value={site} onChange={(e) => onSite(e.target.value)} aria-label="الموقع">
          <option value="all">كل المواقع</option>
          {SITES.map((s) => (
            <option key={s.id} value={s.ar}>
              {s.ar}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <select value={role} onChange={(e) => onRole(e.target.value)} aria-label="الدور">
          {roles.map((r) => (
            <option key={r.id} value={r.ar}>
              {r.ar}
            </option>
          ))}
        </select>
      </label>

      <button className="icon-btn" aria-label="التنبيهات">
        <Bell size={16} strokeWidth={1.8} />
        <span className="dot" />
      </button>

      <button className="avatar" aria-label="الحساب">
        <span>EA</span>
      </button>
    </header>
  );
}
