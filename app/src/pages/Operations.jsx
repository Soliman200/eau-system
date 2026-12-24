import React from 'react';
import { Package, Route, Truck, Users } from 'lucide-react';
import { TRIPS, TRIP_COUNTS } from '../data/demo';
import { Card, CardHead, Kpi, SectionHead, StatusTag, Table, Tag, nf } from '../components/ui';

export default function Operations() {
  const cartons = TRIPS.reduce((s, t) => s + t.cartons, 0);
  const reps = new Set(TRIPS.flatMap((t) => t.reps)).size;

  return (
    <>
      <SectionHead
        en="Operations & distribution"
        title="التشغيل والتوزيع"
        sub="نقلات اليوم: السواق والمركبة والمناديب وحالة التسليم."
        actions={<span className="demo-tag">أرقام تجريبية للاختبار</span>}
      />

      <div className="grid grid-kpi">
        <Kpi icon={Route} en="Trips" label="نقلات اليوم" value={nf(TRIPS.length)} unit="نقلة" bar={100} />
        <Kpi icon={Truck} en="In transit" label="في الطريق" value={nf(TRIP_COUNTS['في الطريق'] || 0)} unit="نقلة" bar={43} />
        <Kpi icon={Package} en="Loaded cartons" label="كراتين محمّلة" value={nf(cartons)} unit="كرتونة" bar={72} />
        <Kpi icon={Users} en="Delivery reps" label="مناديب على النقلات" value={nf(reps)} unit="مندوب" bar={60} />
      </div>

      <Card className="section-gap">
        <CardHead
          en="Today's trips"
          title="النقلات"
          sub="عدد الأوردرات والكراتين في كل نقلة محسوب من أوردرات اليوم."
          demo
        />
        <Table
          columns={[
            { key: 'id', label: 'النقلة' },
            { key: 'driver', label: 'السائق' },
            { key: 'vehicle', label: 'المركبة' },
            { key: 'reps', label: 'المناديب' },
            { key: 'orders', label: 'أوردرات', num: true },
            { key: 'cartons', label: 'كراتين', num: true },
            { key: 'window', label: 'الفترة' },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {TRIPS.map((t) => (
            <tr key={t.id}>
              <td><span className="cell-main">{t.id}</span></td>
              <td>{t.driver}</td>
              <td>
                <span className="cell-main">{t.vehicle}</span>
                <span className="cell-sub">{t.kind}</span>
              </td>
              <td>
                <div className="chips">
                  {t.reps.map((r) => (
                    <Tag key={r} tone="muted">{r}</Tag>
                  ))}
                </div>
              </td>
              <td className="num">{t.orders}</td>
              <td className="num">{nf(t.cartons)}</td>
              <td className="nowrap" style={{ color: 'var(--muted)', fontSize: 11.5 }}>{t.window}</td>
              <td><StatusTag status={t.status} /></td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>إجمالي {nf(cartons)} كرتونة موزعة على {TRIPS.length} نقلات</span>
          <span>{TRIP_COUNTS['تم التسليم'] || 0} نقلة مكتملة</span>
        </div>
      </Card>

      <div className="grid grid-3 section-gap">
        {TRIPS.slice(0, 3).map((t) => (
          <Card key={t.id}>
            <div className="card-pad">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{t.id}</span>
                <StatusTag status={t.status} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.9 }}>
                السائق: {t.driver} · {t.vehicle}
                <br />
                المناديب: {t.reps.join('، ')}
                <br />
                {t.orders} أوردر · {nf(t.cartons)} كرتونة
              </div>
              <div className="kpi-bar" style={{ marginTop: 12 }}>
                <i style={{ width: `${Math.round((t.delivered / Math.max(1, t.orders)) * 100)}%` }} />
              </div>
              <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 6 }}>
                {t.delivered} من {t.orders} أوردر تم تسليمه
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
