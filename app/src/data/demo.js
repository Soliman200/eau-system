/* ============================================================
   EAU · مصدر البيانات الوحيد للتطبيق
   ------------------------------------------------------------
   كل الأرقام هنا تجريبية للاختبار، وتُعدَّل من هذا الملف وحده
   في مرحلة البناء (بدون لمس الشاشات).

   الحقائق المؤكدة الوحيدة (لا تُعدَّل):
   - O Water 600 مل = 20 زجاجة في الكرتونة
   - O Water 1.5 لتر = 12 زجاجة في الكرتونة
   - القطامية: مخزن توزيع مؤكد · الإسكندرية والسويس: للتحقق
   - الأدوار: مدير شركة / مدير موقع / أمين مخزن / مسؤول مبيعات
   ============================================================ */

export const PRODUCTS = [
  { sku: 'OW-600', name: 'O Water 600 مل', nameEn: 'O Water 600 ml', bottlesPerCarton: 20, confirmed: true },
  { sku: 'OW-1500', name: 'O Water 1.5 لتر', nameEn: 'O Water 1.5 L', bottlesPerCarton: 12, confirmed: true },
];

export const SITES = [
  { id: 'qat', ar: 'القطامية', en: 'Qattamiya', type: 'مخزن توزيع', status: 'confirmed', note: 'موقع مؤكد' },
  { id: 'alx', ar: 'الإسكندرية', en: 'Alexandria', type: 'موقع', status: 'verify', note: 'بانتظار التحقق' },
  { id: 'suz', ar: 'السويس', en: 'Suez', type: 'موقع', status: 'verify', note: 'بانتظار التحقق' },
];

export const ROLES = [
  { id: 'admin', ar: 'مدير شركة', en: 'Company Admin' },
  { id: 'site', ar: 'مدير موقع', en: 'Site Manager' },
  { id: 'store', ar: 'أمين مخزن', en: 'Warehouse Clerk' },
  { id: 'sales', ar: 'مسؤول مبيعات', en: 'Sales Officer' },
];

/* ---------------- أرصدة وحدود (تجريبية) ---------------- */

export const STOCK = {
  qat: { 'OW-600': 1240, 'OW-1500': 860 },
  alx: null, // بانتظار التحقق — لا رصيد معروض
  suz: null,
};

export const REORDER = { 'OW-600': 1500, 'OW-1500': 1000 };

export const WEEK = [
  { day: 'السبت', value: 820 },
  { day: 'الأحد', value: 1140 },
  { day: 'الاثنين', value: 960 },
  { day: 'الثلاثاء', value: 1310 },
  { day: 'الأربعاء', value: 780 },
  { day: 'الخميس', value: 1490 },
  { day: 'الجمعة', value: 1210, today: true },
];

/* ---------------- أوردرات (مبنية بشكل ثابت ومتسق) ---------------- */

const CHANNELS = ['تجزئة', 'فنادق ومطاعم'];
const DOC_TYPES = ['فاتورة إلكترونية', 'إذن تسليم'];
const STATUS_PATTERN = [
  'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم',
  'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم', 'تم التسليم',
  'قيد التجهيز', 'قيد التجهيز', 'قيد التجهيز', 'قيد التجهيز', 'قيد التجهيز',
  'في الطريق', 'في الطريق', 'في الطريق',
  'مؤجل', 'مؤجل',
  'بانتظار الموافقة', 'بانتظار الموافقة',
];

function buildOrders() {
  return STATUS_PATTERN.map((status, i) => {
    const n = i + 1;
    const tripIndex = i % 7;
    const sku = i % 3 === 2 ? 'OW-1500' : 'OW-600';
    const qty = 20 + ((i * 37) % 121);
    return {
      id: `SO-${2481 + i}`,
      customer: `عميل عرض ${String(n).padStart(2, '0')}`,
      channel: CHANNELS[i % 2],
      doc: DOC_TYPES[i % 2],
      qty,
      sku,
      site: 'القطامية',
      trip: `نقلة ${String(tripIndex + 1).padStart(2, '0')}`,
      status,
      date: '25/12/2026',
    };
  });
}

export const ORDERS = buildOrders();

/* ---------------- نقلات — أرقامها محسوبة من الأوردرات ---------------- */

const TRIP_BASE = [
  { id: 'نقلة 01', driver: 'سائق 01', vehicle: 'دبابة 03', kind: 'دبابة', reps: ['مندوب 01', 'مندوب 02'], window: '8:00 ص — 1:00 م' },
  { id: 'نقلة 02', driver: 'سائق 02', vehicle: 'جامبو 01', kind: 'جامبو', reps: ['مندوب 03'], window: '9:00 ص — 4:00 م' },
  { id: 'نقلة 03', driver: 'سائق 03', vehicle: 'دبابة 05', kind: 'دبابة', reps: ['مندوب 04'], window: '10:00 ص — 3:00 م' },
  { id: 'نقلة 04', driver: 'سائق 04', vehicle: 'جامبو 02', kind: 'جامبو', reps: ['مندوب 05', 'مندوب 06'], window: '8:30 ص — 5:00 م' },
  { id: 'نقلة 05', driver: 'سائق 05', vehicle: 'دبابة 01', kind: 'دبابة', reps: ['مندوب 07'], window: '11:00 ص — 4:00 م' },
  { id: 'نقلة 06', driver: 'سائق 06', vehicle: 'دبابة 02', kind: 'دبابة', reps: ['مندوب 08'], window: '9:30 ص — 3:30 م' },
  { id: 'نقلة 07', driver: 'سائق 07', vehicle: 'جامبو 03', kind: 'جامبو', reps: ['مندوب 09', 'مندوب 10'], window: '12:00 م — 6:00 م' },
];

function tripStatus(orders) {
  if (orders.some((o) => o.status === 'في الطريق')) return 'في الطريق';
  if (orders.every((o) => o.status === 'تم التسليم')) return 'تم التسليم';
  if (orders.some((o) => o.status === 'مؤجل')) return 'مؤجل';
  return 'بانتظار التحميل';
}

export const TRIPS = TRIP_BASE.map((t) => {
  const orders = ORDERS.filter((o) => o.trip === t.id);
  return {
    ...t,
    orders: orders.length,
    cartons: orders.reduce((s, o) => s + o.qty, 0),
    delivered: orders.filter((o) => o.status === 'تم التسليم').length,
    status: tripStatus(orders),
  };
});

/* ---------------- ملخصات محسوبة ---------------- */

const countBy = (rows, key) =>
  rows.reduce((acc, r) => ({ ...acc, [r[key]]: (acc[r[key]] || 0) + 1 }), {});

export const ORDER_COUNTS = countBy(ORDERS, 'status');
export const TRIP_COUNTS = countBy(TRIPS, 'status');

export const STOCK_TOTALS = {
  cartons: Object.values(STOCK.qat).reduce((a, b) => a + b, 0),
  bottles: PRODUCTS.reduce((s, p) => s + STOCK.qat[p.sku] * p.bottlesPerCarton, 0),
  bySku: PRODUCTS.map((p) => ({
    ...p,
    cartons: STOCK.qat[p.sku],
    bottles: STOCK.qat[p.sku] * p.bottlesPerCarton,
    reorder: REORDER[p.sku],
    gap: Math.max(0, REORDER[p.sku] - STOCK.qat[p.sku]),
  })),
};

export const SHORTAGES = STOCK_TOTALS.bySku.filter((p) => p.gap > 0);

/* ---------------- حركات مخزون ---------------- */

export const MOVEMENTS = [
  { id: 'MV-0142', type: 'إضافة', site: 'القطامية', sku: 'OW-600', qty: 240, by: 'أمين المخزن', date: '25/12/2026', status: 'مسودة' },
  { id: 'MV-0141', type: 'صرف', site: 'القطامية', sku: 'OW-1500', qty: 120, by: 'أمين المخزن', date: '25/12/2026', status: 'معتمد' },
  { id: 'MV-0140', type: 'صرف', site: 'القطامية', sku: 'OW-600', qty: 300, by: 'أمين المخزن', date: '24/12/2026', status: 'معتمد' },
  { id: 'MV-0139', type: 'إضافة', site: 'القطامية', sku: 'OW-1500', qty: 400, by: 'أمين المخزن', date: '24/12/2026', status: 'معتمد' },
  { id: 'MV-0138', type: 'صرف', site: 'القطامية', sku: 'OW-600', qty: 160, by: 'مسؤول المبيعات', date: '23/12/2026', status: 'معتمد' },
  { id: 'MV-0137', type: 'تعديل', site: 'القطامية', sku: 'OW-600', qty: 8, by: 'مدير الموقع', date: '23/12/2026', status: 'مسودة' },
];

/* ---------------- موظفون وأدوار ---------------- */

export const EMPLOYEES = [
  { code: 'EMP-01', role: 'مدير شركة', site: 'كل المواقع', status: 'نشط' },
  { code: 'EMP-02', role: 'مدير موقع', site: 'القطامية', status: 'نشط' },
  { code: 'EMP-03', role: 'أمين مخزن', site: 'القطامية', status: 'نشط' },
  { code: 'EMP-04', role: 'أمين مخزن', site: 'القطامية', status: 'موقوف' },
  { code: 'EMP-05', role: 'مسؤول مبيعات', site: 'القطامية', status: 'نشط' },
  { code: 'EMP-06', role: 'مسؤول مبيعات', site: 'الإسكندرية', status: 'بانتظار التحقق' },
  { code: 'EMP-07', role: 'مدير موقع', site: 'السويس', status: 'بانتظار التحقق' },
];

export const PERMISSIONS = [
  { ar: 'عرض لوحة التحكم', en: 'Overview', admin: true, site: true, store: true, sales: true },
  { ar: 'إضافة حركة مخزون', en: 'Stock movement', admin: true, site: true, store: true, sales: false },
  { ar: 'اعتماد حركة مخزون', en: 'Approve stock', admin: true, site: true, store: false, sales: false },
  { ar: 'تسجيل أوردر بيع', en: 'Sales order', admin: true, site: true, store: false, sales: true },
  { ar: 'إدارة النقلات والتوزيع', en: 'Dispatch', admin: true, site: true, store: false, sales: false },
  { ar: 'اعتماد الطلبات', en: 'Approvals', admin: true, site: false, store: false, sales: false },
  { ar: 'إدارة المستخدمين والأدوار', en: 'Users & roles', admin: true, site: false, store: false, sales: false },
];

/* ---------------- موافقات ---------------- */

export const APPROVALS = [
  { id: 'AP-0091', type: 'إذن صرف مخزون', requester: 'أمين المخزن — القطامية', detail: 'OW-600 · 240 كرتونة', date: '25/12/2026', priority: 'عادي' },
  { id: 'AP-0090', type: 'تعديل رصيد', requester: 'مدير الموقع — القطامية', detail: 'OW-600 · فرق 8 كراتين', date: '25/12/2026', priority: 'يحتاج مراجعة' },
  { id: 'AP-0089', type: 'أوردر بيع', requester: 'مسؤول المبيعات', detail: 'SO-2506 · 120 كرتونة', date: '24/12/2026', priority: 'عادي' },
  { id: 'AP-0088', type: 'إذن إضافة', requester: 'أمين المخزن — القطامية', detail: 'OW-1500 · 400 كرتونة', date: '24/12/2026', priority: 'عادي' },
];

/* ---------------- سجل النشاط ---------------- */

export const ACTIVITY = [
  { id: 'ACT-0312', action: 'اعتماد إذن صرف', detail: 'MV-0141 · OW-1500 · 120 كرتونة', user: 'مدير الموقع', site: 'القطامية', time: '25/12/2026 · 11:42 ص', status: 'معتمد' },
  { id: 'ACT-0311', action: 'إنشاء حركة مخزون', detail: 'MV-0142 · OW-600 · 240 كرتونة', user: 'أمين المخزن', site: 'القطامية', time: '25/12/2026 · 10:18 ص', status: 'مسودة' },
  { id: 'ACT-0310', action: 'تسجيل أوردر بيع', detail: 'SO-2506 · عميل عرض 26', user: 'مسؤول المبيعات', site: 'القطامية', time: '25/12/2026 · 9:55 ص', status: 'بانتظار الموافقة' },
  { id: 'ACT-0309', action: 'إغلاق نقلة', detail: 'نقلة 01 · 4 أوردرات', user: 'سائق 01', site: 'القطامية', time: '25/12/2026 · 1:10 م', status: 'تم التسليم' },
  { id: 'ACT-0308', action: 'تأجيل أوردر', detail: 'SO-2504 · عميل عرض 24', user: 'مسؤول المبيعات', site: 'القطامية', time: '25/12/2026 · 12:30 م', status: 'مؤجل' },
  { id: 'ACT-0307', action: 'طلب تعديل رصيد', detail: 'OW-600 · فرق 8 كراتين', user: 'مدير الموقع', site: 'القطامية', time: '25/12/2026 · 9:20 ص', status: 'بانتظار الموافقة' },
  { id: 'ACT-0306', action: 'تحميل نقلة', detail: 'نقلة 04 · جامبو 02', user: 'أمين المخزن', site: 'القطامية', time: '24/12/2026 · 5:40 م', status: 'معتمد' },
  { id: 'ACT-0305', action: 'تسجيل أوردر بيع', detail: 'SO-2496 · عميل عرض 16', user: 'مسؤول المبيعات', site: 'القطامية', time: '24/12/2026 · 4:12 م', status: 'قيد التجهيز' },
  { id: 'ACT-0304', action: 'إنشاء إذن إضافة', detail: 'MV-0139 · OW-1500 · 400 كرتونة', user: 'أمين المخزن', site: 'القطامية', time: '24/12/2026 · 2:05 م', status: 'معتمد' },
  { id: 'ACT-0303', action: 'تحديث بيانات موقع', detail: 'السويس · بانتظار التحقق', user: 'مدير الشركة', site: 'السويس', time: '23/12/2026 · 1:22 م', status: 'قيد المراجعة' },
];

/* ---------------- إنتاج ---------------- */

export const PRODUCTION = [
  { line: 'خط التعبئة 01', product: 'O Water 600 مل', plan: 900, actual: 860, status: 'يعمل', waste: '1.2%' },
  { line: 'خط التعبئة 02', product: 'O Water 1.5 لتر', plan: 600, actual: 540, status: 'يعمل', waste: '0.8%' },
  { line: 'خط التعبئة 03', product: '—', plan: 0, actual: 0, status: 'متوقف للصيانة', waste: '—' },
];
