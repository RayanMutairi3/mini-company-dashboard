export type SystemStatus = "active" | "warning" | "down";
export type FilterStatus = "all" | SystemStatus;

export const systems = [
  {
    id: 1,
    name: "نظام الحضور والانصراف",
    department: "الموارد البشرية",
    category: "attendance",
    status: "active" as SystemStatus,
    users: 12,
    lastUpdate: "اليوم",
    description: "نظام يستخدم لمتابعة حضور وانصراف الموظفين وحساب ساعات العمل اليومية.",
  },
  {
    id: 2,
    name: "نظام الدعم الفني",
    department: "تقنية المعلومات",
    category: "support",
    status: "active" as SystemStatus,
    users: 4,
    lastUpdate: "منذ ساعتين",
    description: "نظام مخصص لاستقبال طلبات الدعم الفني ومتابعة حل المشاكل التقنية داخل الشركة.",
  },
  {
    id: 3,
    name: "نظام الفواتير",
    department: "المالية",
    category: "billing",
    status: "warning" as SystemStatus,
    users: 3,
    lastUpdate: "أمس",
    description: "نظام يساعد قسم المالية في متابعة الفواتير والمدفوعات وحالة التحصيل.",
  },
  {
    id: 4,
    name: "نظام العملاء",
    department: "المبيعات",
    category: "customers",
    status: "active" as SystemStatus,
    users: 5,
    lastUpdate: "اليوم",
    description: "نظام لإدارة بيانات العملاء ومتابعة التواصل والفرص البيعية.",
  },
  {
    id: 5,
    name: "n8n Automation",
    department: "العمليات",
    category: "automation",
    status: "down" as SystemStatus,
    users: 2,
    lastUpdate: "قبل 3 أيام",
    description: "نظام أتمتة يستخدم لتشغيل بعض المهام المتكررة وربط الخدمات مع بعضها.",
  },
];
export type SystemItem = (typeof systems)[number];

export const employees = [
  { id: 1, name: "أحمد العتيبي", department: "تقنية المعلومات", role: "IT Support" },
  { id: 2, name: "سارة الحربي", department: "الموارد البشرية", role: "HR Officer" },
  { id: 3, name: "محمد القحطاني", department: "المالية", role: "Accountant" },
  { id: 4, name: "نورة المطيري", department: "المبيعات", role: "Sales Coordinator" },
];

export const alerts = [
  "نظام الفواتير يحتاج مراجعة من قسم المالية.",
  "يوجد 3 تذاكر دعم فني مفتوحة.",
  "نظام n8n Automation متوقف مؤقتًا.",
];

export const activities = [
  {
    id: 1,
    title: "تم تحديث نظام الحضور والانصراف",
    time: "اليوم 09:30 ص",
    type: "update",
  },
  {
    id: 2,
    title: "تم فتح 3 تذاكر دعم فني جديدة",
    time: "اليوم 11:15 ص",
    type: "ticket",
  },
  {
    id: 3,
    title: "تمت مراجعة نظام الفواتير",
    time: "أمس 04:20 م",
    type: "finance",
  },
  {
    id: 4,
    title: "تم إيقاف n8n Automation مؤقتًا",
    time: "قبل 3 أيام",
    type: "warning",
  },
];

export const attendanceRecords = [
  {
    id: 1,
    employee: "أحمد العتيبي",
    checkIn: "08:05",
    checkOut: "16:10",
  },
  {
    id: 2,
    employee: "سارة الحربي",
    checkIn: "08:32",
    checkOut: "16:00",
  },
  {
    id: 3,
    employee: "نورة المطيري",
    checkIn: "08:00",
    checkOut: "16:00",
  },
];

export const supportTickets = [
  {
    id: "T-204",
    issue: "مشكلة في البريد الإلكتروني",
    priority: "عالية",
    status: "مفتوحة",
  },
  {
    id: "T-205",
    issue: "إعادة تعيين كلمة مرور",
    priority: "متوسطة",
    status: "مغلقة",
  },
  {
    id: "T-206",
    issue: "بطء في جهاز الموظف",
    priority: "منخفضة",
    status: "قيد المعالجة",
  },
];

export const invoices = [
  {
    id: "INV-1001",
    customer: "شركة النور",
    amount: "2,500 ريال",
    status: "مدفوعة",
  },
  {
    id: "INV-1002",
    customer: "مؤسسة مدار",
    amount: "4,800 ريال",
    status: "معلقة",
  },
  {
    id: "INV-1003",
    customer: "متجر السحاب",
    amount: "1,200 ريال",
    status: "متأخرة",
  },
];

export const customers = [
  {
    id: 1,
    name: "شركة روافد",
    contact: "خالد السبيعي",
    stage: "متابعة",
  },
  {
    id: 2,
    name: "مؤسسة أفق",
    contact: "ريم الحربي",
    stage: "عرض سعر",
  },
  {
    id: 3,
    name: "متجر نقطة",
    contact: "ماجد العتيبي",
    stage: "عميل نشط",
  },
];

export const automations = [
  {
    id: 1,
    task: "إرسال تقرير يومي للإدارة",
    lastRun: "اليوم 09:00 ص",
    status: "ناجح",
  },
  {
    id: 2,
    task: "تنبيه الفواتير المتأخرة",
    lastRun: "أمس",
    status: "ناجح",
  },
  {
    id: 3,
    task: "مزامنة بيانات العملاء",
    lastRun: "قبل 3 أيام",
    status: "متوقف",
  },
];