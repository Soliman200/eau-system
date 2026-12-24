import React from 'react';
import {
  AlertTriangle, ArrowUpRight, Boxes, Building2, ClipboardList, Package, Truck, Warehouse,
} from 'lucide-react';
import {
  ACTIVITY, ORDER_COUNTS, ORDERS, PRODUCTS, SHORTAGES, SITES, STOCK_TOTALS, TRIP_COUNTS, TRIPS, WEEK,
} from '../data/demo';
import { Card, CardHead, DemoTag, Kpi, SectionHead, StatusTag, Tag, nf } from '../components/ui';
import logoStacked from '../assets/logo-elnour-stacked.jpg';

function WeekChart() {
  const max = Math.max(...WEEK.map((d) => d.value));
  const W = 700;
  const H = 252;
  const padX = 18;
  const padTop = 30;
  const padBottom = 34;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const slot = innerW / WEEK.length;
  const bw = Math.min(38, slot * 0.46);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="الكراتين المسلّمة خلال آخر 7 أيام — أرقام تجريبية">
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <line
          key={f}
          className="grid-line"
          x1={padX}
          x2={W - padX}
          y1={padTop + innerH * f}
          y2={padTop + innerH * f}
        />
      ))}
      {WEEK.map((d, i) => {
        const h = (d.value / max) * innerH;
        const x = padX + slot * i + (slot - bw) / 2;
        const y = padTop + innerH - h;
        return (
          <g key={d.day}>
            <rect className={`bar${d.today ? ' hot' : ''}`} x={x} y={y} width={bw} height={h} rx="3" />
            {d.today ? <rect className="bar-cap" x={x} y={y - 4} width={bw} height="3" rx="1.5" /> : null}
            <text className="val" x={x + bw / 2} y={y - 10} textAnchor="middle">
              {nf(d.value)}
            </text>
            <text className="axis" x={x + bw / 2} y={H - 12} textAnchor="middle">
              {d.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Overview({ onNavigate }) {
  const todayOrders = ORDERS.length;
  const trips = TRIPS.length;

  return (
    <>
      <SectionHead
        en="Company overview"
        title="لوحة التحكم"
        sub="نظرة واحدة على المخزون والأوردرات والنقلات في يوم واحد."
        actions={<span className="demo-tag">أرقام تجريبية للاختبار — تتغيّر في مرحلة البناء</span>}
      />

      <div className="grid grid-kpi">
        <Kpi
          icon={Boxes}
          en="Inventory balance"
          label="رصيد المخزن (القطامية)"
          value={nf(STOCK_TOTALS.cartons)}
          unit="كرتونة"
          bar={62}
          foot={<span>600 مل {nf(STOCK_TOTALS.bySku[0].cartons)} · 1.5 لتر {nf(STOCK_TOTALS.bySku[1].cartons)}</span>}
        />
        <Kpi
          icon={ClipboardList}
          en="Orders today"
          label="أوردرات اليوم"
          value={nf(todayOrders)}
          unit="أوردر"
          bar={78}
          foot={<span>{ORDER_COUNTS['تم التسليم'] || 0} تم التسليم · {ORDER_COUNTS['قيد التجهيز'] || 0} قيد التجهيز</span>}
        />
        <Kpi
          icon={AlertTriangle}
          en="Shortages"
          label="نواقص الأصناف"
          value={nf(SHORTAGES.length)}
          unit="صنف"
          bar={25}
          foot={<span>أقل من حد إعادة الطلب</span>}
        />
        <Kpi
          icon={Truck}
          en="Trips today"
          label="نقلات اليوم"
          value={nf(trips)}
          unit="نقلة"
          bar={54}
          foot={<span>{TRIP_COUNTS['في الطريق'] || 0} في الطريق · {TRIP_COUNTS['تم التسليم'] || 0} تم التسليم</span>}
        />
      </div>

      <div className="grid grid-2-1 section-gap">
        <Card>
          <CardHead
            en="Weekly delivery"
            title="الكراتين المسلّمة — آخر 7 أيام"
            sub="رسم توضيحي بأرقام تجريبية، ليس سجل الشركة."
            actions={<DemoTag />}
          />
          <div className="chart-legend">
            <span><i style={{ background: 'var(--green)' }} />أيام سابقة</span>
            <span><i style={{ background: 'var(--green-dark)' }} />اليوم</span>
            <span><i style={{ background: 'var(--gold)' }} />مؤشر اليوم</span>
          </div>
          <div className="chart">
            <WeekChart />
          </div>
          <div className="card-foot">
            <span>إجمالي الأسبوع {nf(WEEK.reduce((s, d) => s + d.value, 0))} كرتونة</span>
            <span>متوسط اليوم {nf(Math.round(WEEK.reduce((s, d) => s + d.value, 0) / WEEK.length))} كرتونة</span>
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHead en="Sites" title="المواقع" sub="حالة كل موقع كما هي معروفة حتى الآن." />
            <div className="card-pad" style={{ paddingTop: 14 }}>
              {SITES.map((s) => (
                <div className="tile" key={s.id}>
                  <span className="tile-ico"><Building2 size={16} strokeWidth={1.7} /></span>
                  <span className="tile-main">
                    <b>{s.ar}</b>
                    <small>{s.type} · <span className="en">{s.en}</span></small>
                  </span>
                  {s.status === 'confirmed' ? <Tag tone="ok">مؤكد</Tag> : <Tag tone="warn">للتحقق</Tag>}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="card-pad" style={{ textAlign: 'center', padding: '20px 18px 18px' }}>
              <img src={logoStacked} alt="El Nour Industry" style={{ height: 62, width: 'auto', margin: '0 auto 12px' }} />
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>النور للصناعة</div>
              <div style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 2 }}>EAU · O Water — القطامية</div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-2 section-gap">
        <Card>
          <CardHead
            en="Recent activity"
            title="آخر النشاط"
            actions={<button className="btn btn-sm" onClick={() => onNavigate('activity')}>سجل النشاط<ArrowUpRight size={13} /></button>}
          />
          <div className="rows">
            {ACTIVITY.slice(0, 5).map((a) => (
              <div className="row-item" key={a.id}>
                <span className="row-ico"><ClipboardList size={15} strokeWidth={1.7} /></span>
                <span className="row-main">
                  <b>{a.action}</b>
                  <small>{a.detail} · {a.user}</small>
                </span>
                <span className="row-time">{a.time.split(' · ')[1]}</span>
                <StatusTag status={a.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHead en="Shortages" title="نواقص الأصناف" sub="أصناف تحت حد إعادة الطلب." demo />
          <div className="rows">
            {STOCK_TOTALS.bySku.map((p) => (
              <div className="row-item" key={p.sku}>
                <span className="row-ico"><Package size={15} strokeWidth={1.7} /></span>
                <span className="row-main">
                  <b>{p.name}</b>
                  <small>{p.sku} · {p.bottlesPerCarton} زجاجة/كرتونة</small>
                </span>
                <span className="row-time">
                  {p.gap > 0 ? `فرق ${nf(p.gap)} كرتونة` : 'فوق الحد'}
                </span>
                {p.gap > 0 ? <Tag tone="warn">ناقص</Tag> : <Tag tone="ok">متاح</Tag>}
              </div>
            ))}
            <div className="row-item">
              <span className="row-ico"><Warehouse size={15} strokeWidth={1.7} /></span>
              <span className="row-main">
                <b>أرصدة المواقع الأخرى</b>
                <small>الإسكندرية والسويس — بانتظار التحقق</small>
              </span>
              <span className="row-time">—</span>
              <Tag tone="muted">غير متاح</Tag>
            </div>
          </div>
          <div className="card-foot">
            <span>الأصناف المعتمدة: {PRODUCTS.length}</span>
            <span>أحجام التعبئة مؤكدة من الشركة</span>
          </div>
        </Card>
      </div>
    </>
  );
}
