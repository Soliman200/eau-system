import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ACTIVITY, SITES } from '../data/demo';
import { Card, CardHead, SectionHead, StatusTag, Table } from '../components/ui';

const STATUSES = ['الكل', 'معتمد', 'مسودة', 'بانتظار الموافقة', 'مؤجل', 'قيد التجهيز', 'تم التسليم'];

export default function ActivityLog() {
  const [q, setQ] = useState('');
  const [site, setSite] = useState('كل المواقع');
  const [status, setStatus] = useState('الكل');

  const rows = useMemo(
    () =>
      ACTIVITY.filter((a) => (q ? `${a.id} ${a.action} ${a.detail} ${a.user}`.toLowerCase().includes(q.toLowerCase()) : true))
        .filter((a) => (site === 'كل المواقع' ? true : a.site === site))
        .filter((a) => (status === 'الكل' ? true : a.status === status)),
    [q, site, status],
  );

  return (
    <>
      <SectionHead
        en="Activity log"
        title="سجل النشاط"
        sub="كل حركة على النظام: من عملها، وفي أي موقع، ومتى."
        actions={<span className="demo-tag">أرقام تجريبية للاختبار</span>}
      />

      <Card>
        <CardHead
          en="Audit trail"
          title="السجل"
          sub="بحث وفلترة بالموقع والحالة."
          demo
          actions={
            <label className="field" style={{ height: 34 }}>
              <Search size={14} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في النشاط…" aria-label="بحث" />
            </label>
          }
        />
        <div className="card-pad" style={{ padding: '12px 22px 0' }}>
          <div className="filter-row">
            <select
              value={site}
              onChange={(e) => setSite(e.target.value)}
              style={{ height: 32, border: '1px solid rgba(171,206,202,.9)', borderRadius: 8, padding: '0 10px', background: '#fff', fontSize: 12 }}
              aria-label="الموقع"
            >
              <option>كل المواقع</option>
              {SITES.map((s) => (
                <option key={s.id}>{s.ar}</option>
              ))}
            </select>
            <div className="chips">
              {STATUSES.map((s) => (
                <button key={s} className={`chip${status === s ? ' on' : ''}`} onClick={() => setStatus(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Table
          columns={[
            { key: 'id', label: 'المعرّف' },
            { key: 'action', label: 'الحركة' },
            { key: 'user', label: 'المستخدم' },
            { key: 'site', label: 'الموقع' },
            { key: 'time', label: 'الوقت' },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {rows.map((a) => (
            <tr key={a.id}>
              <td className="num" style={{ color: 'var(--muted)' }}>{a.id}</td>
              <td>
                <span className="cell-main">{a.action}</span>
                <span className="cell-sub num">{a.detail}</span>
              </td>
              <td>{a.user}</td>
              <td>{a.site}</td>
              <td className="num nowrap" style={{ color: 'var(--muted)' }}>{a.time}</td>
              <td><StatusTag status={a.status} /></td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>{rows.length} حركة معروضة من {ACTIVITY.length}</span>
          <span>السجل الكامل غير متصل بقاعدة بيانات في هذه النسخة</span>
        </div>
      </Card>
    </>
  );
}
