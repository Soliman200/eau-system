import React from 'react';
import { Info } from 'lucide-react';

/* ---------- tags ---------- */

const TONES = {
  ok: 'tag-ok',
  warn: 'tag-warn',
  muted: 'tag-muted',
  danger: 'tag-danger',
  info: 'tag-info',
  gold: 'tag-gold',
};

export function Tag({ tone = 'muted', children }) {
  return <span className={`tag ${TONES[tone] || TONES.muted}`}>{children}</span>;
}

const STATUS_TONE = {
  'معتمد': 'ok',
  'نشط': 'ok',
  'تم التسليم': 'ok',
  'يعمل': 'ok',
  'مسودة': 'muted',
  'قيد التجهيز': 'info',
  'في الطريق': 'info',
  'بانتظار التحميل': 'info',
  'مؤجل': 'warn',
  'بانتظار الموافقة': 'warn',
  'قيد المراجعة': 'warn',
  'بانتظار التحقق': 'warn',
  'يحتاج مراجعة': 'warn',
  'موقوف': 'danger',
  'متوقف للصيانة': 'danger',
};

export function StatusTag({ status }) {
  return <Tag tone={STATUS_TONE[status] || 'muted'}>{status}</Tag>;
}

/* علامة الأرقام التجريبية */
export function DemoTag({ label = 'للاختبار' }) {
  return <span className="demo-tag">{label}</span>;
}

/* ---------- layout ---------- */

export function SectionHead({ en, title, sub, actions }) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{en}</span>
        <h1>{title}</h1>
        {sub ? <p>{sub}</p> : null}
      </div>
      {actions ? <div className="head-actions">{actions}</div> : null}
    </div>
  );
}

export function Card({ children, className = '', style }) {
  return (
    <section className={`card ${className}`} style={style}>
      {children}
    </section>
  );
}

export function CardHead({ en, title, sub, actions, demo }) {
  return (
    <header className="card-head">
      <div>
        {en ? <span className="en">{en}</span> : null}
        <h2>
          {title}
          {demo ? <DemoTag /> : null}
        </h2>
        {sub ? <div className="sub">{sub}</div> : null}
      </div>
      {actions ? <div className="head-actions">{actions}</div> : null}
    </header>
  );
}

export function Kpi({ icon: Icon, en, label, value, unit, foot, bar, demo = true }) {
  return (
    <article className="card">
      <div className="kpi">
        <div className="kpi-top">
          <span className="kpi-ico">{Icon ? <Icon size={17} strokeWidth={1.8} /> : null}</span>
          {demo ? <DemoTag /> : null}
        </div>
        <div>
          <div className="kpi-label">
            <span className="en">{en}</span>
            {label}
          </div>
          <div className="kpi-value">
            {value}
            {unit ? <small>{unit}</small> : null}
          </div>
        </div>
        {typeof bar === 'number' ? (
          <div className="kpi-bar" aria-hidden="true">
            <i style={{ width: `${Math.max(0, Math.min(100, bar))}%` }} />
          </div>
        ) : null}
        {foot ? <div className="kpi-foot">{foot}</div> : null}
      </div>
    </article>
  );
}

export function Notice({ children, tone = 'gold' }) {
  return (
    <div className="notice">
      <Info size={15} />
      <div>{children}</div>
    </div>
  );
}

/* ---------- table ---------- */

export function Table({ columns, children }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key || c} className={c.num ? 'num' : undefined}>
                {c.label || c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/* ---------- modal ---------- */

export function Modal({ title, sub, onClose, children, foot }) {
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-head">
          <div>
            <h3>{title}</h3>
            {sub ? <p>{sub}</p> : null}
          </div>
          <button className="close-x" onClick={onClose} aria-label="إغلاق">
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {foot ? <div className="modal-foot">{foot}</div> : null}
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

export const nf = (n) => new Intl.NumberFormat('en-US').format(n);
