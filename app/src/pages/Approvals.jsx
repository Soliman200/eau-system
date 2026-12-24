import React, { useState } from 'react';
import { CheckCheck, Clock3, Inbox, X } from 'lucide-react';
import { APPROVALS } from '../data/demo';
import { Card, CardHead, Kpi, SectionHead, StatusTag, Table, Tag, nf } from '../components/ui';

export default function Approvals() {
  const [rows, setRows] = useState(APPROVALS.map((r) => ({ ...r, state: 'pending' })));
  const pending = rows.filter((r) => r.state === 'pending');
  const done = rows.filter((r) => r.state !== 'pending');

  const decide = (id, state) => setRows(rows.map((r) => (r.id === id ? { ...r, state } : r)));

  return (
    <>
      <SectionHead
        en="Approvals"
        title="الموافقات"
        sub="طلبات بانتظار موافقة مدير الشركة أو مدير الموقع."
        actions={<span className="demo-tag">أرقام تجريبية للاختبار</span>}
      />

      <div className="grid grid-kpi">
        <Kpi icon={Inbox} en="Pending" label="بانتظار الموافقة" value={nf(pending.length)} unit="طلب" bar={100} />
        <Kpi icon={CheckCheck} en="Decided" label="تم البت فيها" value={nf(done.length)} unit="طلب" bar={0} demo={false} />
        <Kpi icon={Clock3} en="Avg. age" label="أقدم طلب" value="2" unit="يوم" bar={40} />
        <Kpi icon={Inbox} en="Types" label="أنواع الطلبات" value={nf(new Set(rows.map((r) => r.type)).size)} unit="نوع" bar={60} demo={false} />
      </div>

      <Card className="section-gap">
        <CardHead
          en="Requests"
          title="طلبات بانتظار الموافقة"
          sub="الموافقة هنا محلية للعرض فقط — لا تُرحَّل على رصيد."
          demo
        />
        <Table
          columns={[
            { key: 'id', label: 'الطلب' },
            { key: 'type', label: 'النوع' },
            { key: 'requester', label: 'مقدم الطلب' },
            { key: 'detail', label: 'التفاصيل' },
            { key: 'date', label: 'التاريخ' },
            { key: 'priority', label: 'الأولوية' },
            { key: 'action', label: 'القرار' },
          ]}
        >
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="num">{r.id}</td>
              <td><span className="cell-main">{r.type}</span></td>
              <td>{r.requester}</td>
              <td className="num" style={{ color: 'var(--ink-2)' }}>{r.detail}</td>
              <td className="num" style={{ color: 'var(--muted)' }}>{r.date}</td>
              <td>{r.priority === 'عادي' ? <Tag tone="muted">عادي</Tag> : <Tag tone="warn">{r.priority}</Tag>}</td>
              <td>
                {r.state === 'pending' ? (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-sm btn-primary" onClick={() => decide(r.id, 'approved')}>
                      <CheckCheck size={13} /> موافقة
                    </button>
                    <button className="btn btn-sm" onClick={() => decide(r.id, 'rejected')}>
                      <X size={13} /> رفض
                    </button>
                  </div>
                ) : r.state === 'approved' ? (
                  <StatusTag status="معتمد" />
                ) : (
                  <Tag tone="danger">مرفوض</Tag>
                )}
              </td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>{pending.length} طلب بانتظار القرار</span>
          <span>القرار هنا للعرض فقط</span>
        </div>
      </Card>
    </>
  );
}
