import React from 'react';
import {
  Activity, Factory, LayoutDashboard, ShieldCheck, ShoppingCart, Truck, Users, Warehouse,
} from 'lucide-react';
import logoElnour from '../assets/logo-elnour-h.png';
import logoEau from '../assets/logo-eau.jpg';

export const NAV = [
  { id: 'overview', ar: 'لوحة التحكم', en: 'Overview', icon: LayoutDashboard },
  { id: 'inventory', ar: 'المخزون', en: 'Inventory', icon: Warehouse },
  { id: 'sales', ar: 'المبيعات', en: 'Sales', icon: ShoppingCart },
  { id: 'operations', ar: 'التشغيل والتوزيع', en: 'Operations', icon: Truck },
  { id: 'production', ar: 'الإنتاج', en: 'Production', icon: Factory },
  { id: 'employees', ar: 'الموظفون والأدوار', en: 'People & roles', icon: Users },
  { id: 'approvals', ar: 'الموافقات', en: 'Approvals', icon: ShieldCheck },
  { id: 'activity', ar: 'سجل النشاط', en: 'Activity log', icon: Activity },
];

export default function Sidebar({ page, onNavigate, approvalsCount }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src={logoElnour} alt="El Nour Industry" />
        <span className="brand-sub">EAU · نظام إدارة الشركة</span>
      </div>

      <div className="nav-label">الوحدات</div>
      <nav className="nav">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item${active ? ' active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={17} strokeWidth={1.7} />
              <span className="nav-text">
                <span className="nav-ar">{item.ar}</span>
                <span className="nav-en">{item.en}</span>
              </span>
              {item.id === 'approvals' && approvalsCount ? <span className="nav-count">{approvalsCount}</span> : null}
            </button>
          );
        })}
      </nav>

      <div className="side-foot">
        <div className="side-card">
          <img src={logoEau} alt="EAU Waters" />
          <div className="side-card-meta">
            <span>O Water</span>
            <b>v1.0</b>
          </div>
        </div>
        <p className="side-note">
          نسخة عرض للاختبار — أرقام تجريبية تتغيّر في مرحلة البناء.
        </p>
      </div>
    </aside>
  );
}
