import React from 'react';
import { Factory, Gauge, PackageCheck, Recycle } from 'lucide-react';
import { PRODUCTION } from '../data/demo';
import { Card, CardHead, Kpi, Notice, SectionHead, StatusTag, Table, nf } from '../components/ui';

export default function Production() {
  const working = PRODUCTION.filter((p) => p.status === 'يعمل').length;
  const plan = PRODUCTION.reduce((s, p) => s + p.plan, 0);
  const actual = PRODUCTION.reduce((s, p) => s + p.actual, 0);

  return (
    <>
      <SectionHead
        en="Production"
        title="الإنتاج"
        sub="خطوط التعبئة والمخطط اليومي — أرقام تجريبية للاختبار."
        actions={<span className="demo-tag">أرقام تجريبية للاختبار</span>}
      />

      <div className="grid grid-kpi">
        <Kpi icon={Factory} en="Running lines" label="خطوط تعمل" value={nf(working)} unit={`من ${PRODUCTION.length}`} bar={(working / PRODUCTION.length) * 100} />
        <Kpi icon={Gauge} en="Daily plan" label="مخطط اليوم" value={nf(plan)} unit="كرتونة" bar={100} />
        <Kpi icon={PackageCheck} en="Actual output" label="الإنتاج الفعلي" value={nf(actual)} unit="كرتونة" bar={Math.round((actual / plan) * 100)} />
        <Kpi icon={Recycle} en="Waste" label="الهدر" value="1.0" unit="%" bar={10} />
      </div>

      <Card className="section-gap">
        <CardHead en="Filling lines" title="خطوط التعبئة" sub="التقدم = الفعلي ÷ المخطط." demo />
        <Table
          columns={[
            { key: 'line', label: 'الخط' },
            { key: 'product', label: 'الصنف' },
            { key: 'plan', label: 'المخطط', num: true },
            { key: 'actual', label: 'الفعلي', num: true },
            { key: 'progress', label: 'التقدم' },
            { key: 'waste', label: 'الهدر', num: true },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {PRODUCTION.map((p) => {
            const pct = p.plan ? Math.round((p.actual / p.plan) * 100) : 0;
            return (
              <tr key={p.line}>
                <td><span className="cell-main">{p.line}</span></td>
                <td>{p.product}</td>
                <td className="num">{nf(p.plan)}</td>
                <td className="num">{nf(p.actual)}</td>
                <td>
                  <div className="mini-bar">
                    <span className="num">{pct}%</span>
                    <i><b style={{ width: `${pct}%` }} /></i>
                  </div>
                </td>
                <td className="num" style={{ color: 'var(--muted)' }}>{p.waste}</td>
                <td><StatusTag status={p.status} /></td>
              </tr>
            );
          })}
        </Table>
        <div className="card-foot">
          <span>المخطط {nf(plan)} كرتونة · الفعلي {nf(actual)} كرتونة</span>
          <span>بيانات عرض</span>
        </div>
      </Card>

      <div className="section-gap">
        <Notice>
          شاشة الإنتاج واجهة عرض فقط في هذه النسخة: لا يوجد ربط بخطوط التعبئة ولا تسجيل إنتاج فعلي.
          الأرقام للاختبار وتُعدَّل من ملف البيانات في مرحلة البناء.
        </Notice>
      </div>
    </>
  );
}
