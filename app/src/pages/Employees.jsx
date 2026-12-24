import React from 'react';
import { Check, Minus, UserCog } from 'lucide-react';
import { EMPLOYEES, PERMISSIONS, ROLES } from '../data/demo';
import { Card, CardHead, Notice, SectionHead, StatusTag, Table, Tag } from '../components/ui';

const ROLE_DESC = {
  'مدير شركة': 'كل الصلاحيات على كل المواقع، واعتماد الطلبات وإدارة المستخدمين.',
  'مدير موقع': 'إدارة مخزون وأوردرات ونقلات الموقع الذي يديره.',
  'أمين مخزن': 'تسجيل حركات المخزون والتحميل، بدون اعتماد.',
  'مسؤول مبيعات': 'تسجيل الأوردرات ومتابعة العملاء، بدون اعتماد مخزون.',
};

const ROLE_KEY = { 'مدير شركة': 'admin', 'مدير موقع': 'site', 'أمين مخزن': 'store', 'مسؤول مبيعات': 'sales' };

export default function Employees() {
  return (
    <>
      <SectionHead
        en="People & roles"
        title="الموظفون والأدوار"
        sub="أربعة أدوار أساسية، وكل دور يفتح ما يخصه فقط."
        actions={<span className="demo-tag">أسماء وأكواد تجريبية</span>}
      />

      <div className="grid grid-kpi">
        {ROLES.map((r) => (
          <Card key={r.id}>
            <div className="card-pad" style={{ paddingBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <span className="kpi-ico"><UserCog size={17} strokeWidth={1.7} /></span>
                <span className="en" style={{ fontSize: 9, letterSpacing: '.14em', color: 'var(--green)', textTransform: 'uppercase' }}>{r.en}</span>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 600 }}>{r.ar}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6, lineHeight: 1.75 }}>{ROLE_DESC[r.ar]}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="section-gap">
        <CardHead en="Permissions matrix" title="مصفوفة الصلاحيات" sub="ما يستطيع كل دور عمله في النظام." />
        <Table
          columns={[
            { key: 'perm', label: 'الصلاحية' },
            ...ROLES.map((r) => ({ key: r.id, label: r.ar })),
          ]}
        >
          {PERMISSIONS.map((p) => (
            <tr key={p.en}>
              <td>
                <span className="cell-main">{p.ar}</span>
                <span className="cell-sub">{p.en}</span>
              </td>
              {ROLES.map((r) => {
                const allowed = p[ROLE_KEY[r.ar]];
                return (
                  <td key={r.id} style={{ width: 120 }}>
                    {allowed ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#33625c', fontSize: 11.5 }}>
                        <Check size={14} strokeWidth={2.4} /> مسموح
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#b9c3bf', fontSize: 11.5 }}>
                        <Minus size={14} strokeWidth={2.4} /> لا
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>الصلاحيات تُطبَّق على مستوى الخادم في مرحلة البناء</span>
          <span>هذه النسخة عرض فقط</span>
        </div>
      </Card>

      <Card className="section-gap">
        <CardHead
          en="Users"
          title="المستخدمون"
          sub="أكواد تجريبية — لا أسماء أو بيانات موظفين حقيقية."
          demo
          actions={<Tag tone="muted">لا يوجد تسجيل دخول بعد</Tag>}
        />
        <Table
          columns={[
            { key: 'code', label: 'الكود' },
            { key: 'role', label: 'الدور' },
            { key: 'site', label: 'الموقع' },
            { key: 'status', label: 'الحالة' },
          ]}
        >
          {EMPLOYEES.map((e) => (
            <tr key={e.code}>
              <td className="num">{e.code}</td>
              <td><span className="cell-main">{e.role}</span></td>
              <td>{e.site}</td>
              <td><StatusTag status={e.status} /></td>
            </tr>
          ))}
        </Table>
        <div className="card-foot">
          <span>{EMPLOYEES.length} مستخدم تجريبي</span>
          <span>الأدوار المطلوبة: 4</span>
        </div>
      </Card>

      <div className="section-gap">
        <Notice>
          <span>
            الأدوار هنا هي المطلوبة من الشركة. في مرحلة البناء تُربط بصلاحيات الخادم، ويُمنع أي مستخدم من رؤية
            بيانات موقع لا يخصه.
          </span>
        </Notice>
      </div>
    </>
  );
}
