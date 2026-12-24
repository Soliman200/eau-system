import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock3, FileText, Receipt, Truck } from 'lucide-react';
import { ORDERS, ORDER_COUNTS, PRODUCTS } from '../data/demo';
import { Card, CardHead, Kpi, Notice, SectionHead, StatusTag, Table, Tag, nf } from '../components/ui';

const FILTERS = ['الكل', 'تم التسليم', 'قيد التجهيز', 'في الطريق', 'مؤجل', 'بانتظار الموافقة'];

export default function Sales() {
  const [filter, setFilter] = useState('الكل');
  const [doc, setDoc] = useState('الكل');
  const [q, setQ] = useState('');

  const rows = useMemo(
    () =>
      ORDERS.filter((o) => (filter === 'الكل' ? true : o.status === filter))
        .filter((o) => (doc === 'الكل' ? true : o.doc === doc))
        .filter((o) => (q ? `${o.id} ${o.customer} ${o.trip}`.includes(q) : true)),
    [filter, doc, q],
  );

  const cartons = rows.reduce((s, o) => s + o.qty, 0);

  return (
    <>
      <SectionHead
        en="Sales"
        title="المبيعات"
        sub="أوردرات اليوم وطريقة خروج كل أوردر: فاتورة إلكترونية أو إذن تسليم."
        actions={<span className="demo-tag">أرقام تجريبية للاختبار</span>}
      />

      <div className="grid grid-kpi">
        <Kpi icon={Receipt} en="Orders" label="أوردرات اليوم" value={nf(ORDERS.length)} unit="أوردر" bar={100} />
        <Kpi icon={CheckCircle2} en="Delivered" label="تم التسليم" value={nf(ORDER_COUNTS['تم التسليم'] || 0)} unit="أوردر" bar={70} />
        <Kpi icon={Truck} en="In transit" label="في الطريق" value={nf(ORDER_COUNTS['في الطريق'] || 0)} unit="أوردر" bar={30} />
        <Kpi icon={Clock3} en="Postponed" label="مؤجل" value={nf(ORDER_COUNTS['مؤجل'] || 0)} unit="أوردر" bar={12} />
      </div>

      <div className="grid grid-2 section-gap">
        <Card>
          <CardHead en="Documents" title="طريقة خروج الأوردر" sub="حسب نوع العميل." />
          <div className="rows">
            <div className="row-item">
              <span className="row-ico"><FileText size={15} strokeWidth={1.7} /></span>
              <span className="row-main">
                <b>فاتورة إلكترونية</b>
                <small>تخرج مع كبار العملاء وتُسلَّم للمحاسب.</small>
              </span>
              <Tag tone="info">كبار العملاء</Tag>
            </div>
            <div className="row-item">
              <span className="row-ico"><Receipt size={15} strokeWidth={1.7} /></span>
              <span className="row-main">
                <b>إذن تسليم</b>
                <small>تخرج مع العملاء النقديين ومعها التحصيل.</small>
              </span>
              <Tag tone="muted">نقدي</Tag>
            </div>
          </div>
        </Card>

        <Card>
          <CardHead en="Pack sizes" title="أحجام التعبئة المعتمدة" sub="مؤكدة من الشركة — تُستخدم في حساب الكراتين." />
          <Table
            columns={[
              { key: 'name', label: 'الصنف' },
              { key: 'pack', label: 'التعبئة' },
              { key: 'note', label: 'ملاحظة' },
            ]}
          >
            {PRODUCTS.map((p) => (
              <tr key={p.sku}>
                <td>
                  <span className="cell-main">{p.name}</span>
                  <span className="cell-sub">{p.sku}</span>
                </td>
                <td className="num">{p.bottlesPerCarton} زجاجة / كرتونة</td>
                <td><Tag tone="ok">مؤكد</Tag></td>
              </tr>
            ))}
          </Table>
          <div className="card-foot">
            <span>الكميات في الشاشات بالكرتونة</span>
            <span>—</span>
          </div>
        </Card>
      </div>

      <Card className="section-gap">
        <CardHead
          en="Orders"
          title="أوردرات اليوم"
          demo
          actions={
            <div className="filter-row">
              <label className="field" style={{ height: 32 }}>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="رقم الأوردر أو العميل"
                  aria-label="بحث في الأوردرات"
                  style={{ width: 170 }}
                />
              </label>
              <div className="chips">
                {['الكل', 'فاتورة إلكترونية', 'إذن تسليم'].map((d) => (
                  <button key={d} className={`chip${doc === d ? ' on' : ''}`} onClick={() => setDoc(d)}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          }
        />
        <div className="card-pad" style={{ padding: '12px 22px 0' }}>
          <div className="chips">
            {FILTERS.map((f) => (
              <button key={f} className={`chip${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>
                {f}
                {f !== 'الكل' ? <span style={{ opacity: 0.7 }}> · {ORDER_COUNTS[f] || 0}</span> : null}
              </button>
            ))}
          </div>
        </div>
        <Table
          columns={[
            { key: 'id', label: 'الأوردر' },
            { key: 'customer', label: 'العميل' },
            { key: 'channel', label: 'القناة' },
            { key: 'doc', label: 'المستند' },
            { key: 'sku', label: 'الصنف' },
            { key: 'qty', label: 'الكمية (كرتونة)', num: true },
            { key: 'trip', label: 'النقلة' },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {rows.map((o) => (
            <tr key={o.id}>
              <td className="num">{o.id}</td>
              <td><span className="cell-main">{o.customer}</span></td>
              <td style={{ color: 'var(--muted)' }}>{o.channel}</td>
              <td><Tag tone={o.doc === 'فاتورة إلكترونية' ? 'info' : 'muted'}>{o.doc}</Tag></td>
              <td className="num">{o.sku}</td>
              <td className="num">{nf(o.qty)}</td>
              <td style={{ color: 'var(--muted)' }}>{o.trip}</td>
              <td><StatusTag status={o.status} /></td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>{rows.length} أوردر · {nf(cartons)} كرتونة</span>
          <span>بيانات عرض — لا توجد أسعار أو تحصيل في هذه النسخة</span>
        </div>
      </Card>

      <div className="section-gap">
        <Notice>
          <b>ملاحظة:</b> لا تُدخل بيانات عملاء حقيقية في هذه النسخة. الأسماء والأرقام هنا للاختبار فقط،
          وستُستبدل ببيانات التشغيل الفعلية في مرحلة البناء.
        </Notice>
      </div>
    </>
  );
}
