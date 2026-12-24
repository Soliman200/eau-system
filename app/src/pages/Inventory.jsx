import React, { useMemo, useState } from 'react';
import { Building2, Package, Plus, Warehouse } from 'lucide-react';
import { MOVEMENTS, PRODUCTS, SITES, STOCK, STOCK_TOTALS } from '../data/demo';
import { Card, CardHead, DemoTag, Modal, SectionHead, StatusTag, Table, Tag, nf } from '../components/ui';

export default function Inventory() {
  const [rows, setRows] = useState(MOVEMENTS);
  const [filter, setFilter] = useState('الكل');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: 'إضافة', sku: 'OW-600', qty: '120' });

  const visible = useMemo(
    () => (filter === 'الكل' ? rows : rows.filter((r) => r.status === filter)),
    [rows, filter],
  );

  function addMovement() {
    const qty = Number(form.qty) || 0;
    setRows([
      {
        id: `MV-${String(143 + rows.length - MOVEMENTS.length).padStart(4, '0')}`,
        type: form.type,
        site: 'القطامية',
        sku: form.sku,
        qty,
        by: 'أمين المخزن',
        date: '25/12/2026',
        status: 'مسودة',
      },
      ...rows,
    ]);
    setOpen(false);
  }

  return (
    <>
      <SectionHead
        en="Inventory"
        title="المخزون"
        sub="المخازن والأصناف وحركة المخزون — كل حركة تبدأ مسودة ثم تُعتمد."
        actions={
          <>
            <span className="demo-tag">أرقام تجريبية للاختبار</span>
            <button className="btn btn-primary" onClick={() => setOpen(true)}>
              <Plus size={15} /> حركة جديدة
            </button>
          </>
        }
      />

      <div className="grid grid-3">
        {SITES.map((s) => {
          const stock = STOCK[s.id];
          return (
            <Card key={s.id}>
              <div className="card-pad" style={{ paddingBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span className="kpi-ico"><Building2 size={17} strokeWidth={1.7} /></span>
                  {s.status === 'confirmed' ? <Tag tone="ok">مؤكد</Tag> : <Tag tone="warn">للتحقق</Tag>}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{s.ar}</div>
                <div style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 2 }}>
                  {s.type} · <span className="en" style={{ letterSpacing: '.1em' }}>{s.en}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 14 }}>
                  <span style={{ fontSize: 24, fontWeight: 600 }} className="num">
                    {stock ? nf(Object.values(stock).reduce((a, b) => a + b, 0)) : '—'}
                  </span>
                  <small style={{ fontSize: 11, color: 'var(--muted)' }}>كرتونة</small>
                  {stock ? <DemoTag /> : null}
                </div>
                <div style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 4 }}>
                  {stock ? 'رصيد تجريبي — يتغيّر في مرحلة البناء' : 'لا يوجد رصيد مسجّل حتى التحقق من الموقع'}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="section-gap">
        <CardHead
          en="Products"
          title="الأصناف وأحجام التعبئة"
          sub="أحجام التعبئة مؤكدة من الشركة، والأرصدة أرقام تجريبية."
        />
        <Table
          columns={[
            { key: 'sku', label: 'الكود' },
            { key: 'name', label: 'الصنف' },
            { key: 'pack', label: 'حجم التعبئة' },
            { key: 'cartons', label: 'الرصيد (كرتونة)', num: true },
            { key: 'bottles', label: 'ما يعادل (زجاجة)', num: true },
            { key: 'reorder', label: 'حد إعادة الطلب', num: true },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {STOCK_TOTALS.bySku.map((p) => (
            <tr key={p.sku}>
              <td className="num" style={{ color: 'var(--muted)' }}>{p.sku}</td>
              <td>
                <span className="cell-main">{p.name}</span>
                <span className="cell-sub">{p.nameEn}</span>
              </td>
              <td>
                <span className="cell-main num">{p.bottlesPerCarton} زجاجة / كرتونة</span>
                <span className="cell-sub">حجم معتمد</span>
              </td>
              <td className="num">{nf(p.cartons)}</td>
              <td className="num" style={{ color: 'var(--muted)' }}>{nf(p.bottles)}</td>
              <td className="num" style={{ color: 'var(--muted)' }}>{nf(p.reorder)}</td>
              <td>{p.gap > 0 ? <Tag tone="warn">ناقص {nf(p.gap)}</Tag> : <Tag tone="ok">متاح</Tag>}</td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>الرصيد محسوب للقطامية فقط — المواقع الأخرى بانتظار التحقق.</span>
          <span>عدد الزجاجات = الكراتين × حجم التعبئة</span>
        </div>
      </Card>

      <Card className="section-gap">
        <CardHead
          en="Stock movements"
          title="حركة المخزون"
          sub="إذن إضافة / صرف — الحالة تبدأ مسودة ثم تُعتمد."
          demo
          actions={
            <div className="chips">
              {['الكل', 'مسودة', 'معتمد'].map((f) => (
                <button key={f} className={`chip${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          }
        />
        <Table
          columns={[
            { key: 'id', label: 'رقم الإذن' },
            { key: 'type', label: 'النوع' },
            { key: 'sku', label: 'الصنف' },
            { key: 'qty', label: 'الكمية (كرتونة)', num: true },
            { key: 'site', label: 'المخزن' },
            { key: 'by', label: 'بواسطة' },
            { key: 'date', label: 'التاريخ' },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {visible.map((r) => (
            <tr key={r.id}>
              <td className="num">{r.id}</td>
              <td>
                <Tag tone={r.type === 'إضافة' ? 'ok' : r.type === 'صرف' ? 'info' : 'gold'}>{r.type}</Tag>
              </td>
              <td className="num">{r.sku}</td>
              <td className="num">{nf(r.qty)}</td>
              <td>{r.site}</td>
              <td>{r.by}</td>
              <td className="num" style={{ color: 'var(--muted)' }}>{r.date}</td>
              <td><StatusTag status={r.status} /></td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>{visible.length} حركة معروضة</span>
          <span>لا يوجد ترحيل محاسبي في هذه النسخة</span>
        </div>
      </Card>

      {open ? (
        <Modal
          title="حركة مخزون جديدة"
          sub="تُسجَّل كمسودة محلية للاختبار — لا تُرحَّل على رصيد حقيقي."
          onClose={() => setOpen(false)}
          foot={
            <>
              <button className="btn btn-primary" onClick={addMovement}>حفظ كمسودة</button>
              <button className="btn" onClick={() => setOpen(false)}>إلغاء</button>
            </>
          }
        >
          <div className="form-row">
            <label>نوع الحركة</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>إضافة</option>
              <option>صرف</option>
            </select>
          </div>
          <div className="form-row">
            <label>الصنف</label>
            <select value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })}>
              {PRODUCTS.map((p) => (
                <option key={p.sku} value={p.sku}>
                  {p.name} — {p.bottlesPerCarton} زجاجة/كرتونة
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label>الكمية (كرتونة)</label>
            <input type="number" min="1" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
          </div>
          <div className="form-row">
            <label>المخزن</label>
            <input value="القطامية" readOnly />
          </div>
        </Modal>
      ) : null}
    </>
  );
}
