import { useState } from "react";
import { SystemCard } from "./components/SystemCard";
import { SystemDetailsModal } from "./components/SystemDetailsModal";

import {
  activities,
  alerts,
  employees,
  systems,
  type FilterStatus,
} from "./data/dashboardData";


function getActivityDotStyle(type: string) {
  if (type === "update") return "bg-blue-500";
  if (type === "ticket") return "bg-green-500";
  if (type === "finance") return "bg-yellow-500";
  return "bg-red-500";
}

export default function App() {
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSystem, setSelectedSystem] = useState<(typeof systems)[number] | null>(null);
  const activeSystems = systems.filter((system) => system.status === "active").length;
  const warningSystems = systems.filter((system) => system.status === "warning").length;
  const downSystems = systems.filter((system) => system.status === "down").length;

const filteredSystems = systems.filter((system) => {
  const matchesStatus = filter === "all" || system.status === filter;

  const matchesSearch =
    system.name.includes(searchTerm) ||
    system.department.includes(searchTerm);

  return matchesStatus && matchesSearch;
});
  return (
    <main dir="rtl" className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500"> بيئة عرض لشركة صغيرة </p>
          <h1 className="mt-2 text-3xl font-bold">منصة العمليات الداخلية للشركات الصغيرة</h1>
          <p className="mt-2 text-slate-600">
لوحة تشغيلية تجمع أنظمة الشركة في مكان واحد، وتعرض بيانات الحضور، الدعم الفني، الفواتير، العملاء، والأتمتة بشكل مبسط ومنظم.          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">عدد الموظفين</p>
            <h2 className="mt-2 text-3xl font-bold">{employees.length}</h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">عدد الأنظمة</p>
            <h2 className="mt-2 text-3xl font-bold">{systems.length}</h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">أنظمة تعمل</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">{activeSystems}</h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">تحتاج متابعة / متوقفة</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-600">
              {warningSystems + downSystems}
            </h2>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm">
  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
    <div>
      <p className="text-sm text-slate-500">ملخص اليوم</p>
      <h2 className="mt-1 text-xl font-bold text-slate-900">
        الحالة التشغيلية العامة للشركة مستقرة
      </h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        تعمل أغلب الأنظمة بشكل طبيعي، مع وجود بعض العناصر التي تحتاج متابعة من الأقسام المختصة.
      </p>
    </div>

    <div className="rounded-2xl bg-slate-50 p-4 text-sm">
      <p className="text-slate-500">أولوية المتابعة</p>
      <p className="mt-1 font-bold text-orange-600">
        نظام الفواتير و n8n Automation
      </p>
    </div>
  </div>
</section>

<section className="grid gap-4 md:grid-cols-5">
  <button
  onClick={() => setSelectedSystem(systems.find((system) => system.category === "attendance") ?? null)}
  className="rounded-2xl bg-white p-4 text-right shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>
  <p className="text-sm text-slate-500">الموارد البشرية</p>
  <h3 className="mt-2 font-bold text-slate-900">الحضور والانصراف</h3>
  <p className="mt-1 text-xs text-slate-500">متابعة ساعات الموظفين اليومية</p>
</button>

  <button
  onClick={() =>
    setSelectedSystem(
      systems.find((system) => system.category === "support") ?? null
    )
  }
  className="rounded-2xl bg-white p-4 text-right shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>
  <p className="text-sm text-slate-500">تقنية المعلومات</p>
  <h3 className="mt-2 font-bold text-slate-900">الدعم الفني</h3>
  <p className="mt-1 text-xs text-slate-500">إدارة التذاكر والمشاكل التقنية</p>
</button>

  <button
  onClick={() =>
    setSelectedSystem(
      systems.find((system) => system.category === "billing") ?? null
    )
  }
  className="rounded-2xl bg-white p-4 text-right shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>
  <p className="text-sm text-slate-500">المالية</p>
  <h3 className="mt-2 font-bold text-slate-900">الفواتير</h3>
  <p className="mt-1 text-xs text-slate-500">متابعة المدفوعات والتحصيل</p>
</button>

<button
    onClick={() =>
      setSelectedSystem(
        systems.find((system) => system.category === "customers") ?? null
      )
    }
    className="rounded-2xl bg-white p-4 text-right shadow-sm transition hover:-translate-y-1 hover:shadow-md"
  >
    <p className="text-sm text-slate-500">المبيعات</p>
    <h3 className="mt-2 font-bold text-slate-900">العملاء</h3>
    <p className="mt-1 text-xs text-slate-500">
      إدارة العملاء والفرص البيعية
    </p>
  </button>

  <button
    onClick={() =>
      setSelectedSystem(
        systems.find((system) => system.category === "automation") ?? null
      )
    }
    className="rounded-2xl bg-white p-4 text-right shadow-sm transition hover:-translate-y-1 hover:shadow-md"
  >
    <p className="text-sm text-slate-500">العمليات</p>
    <h3 className="mt-2 font-bold text-slate-900">الأتمتة</h3>
    <p className="mt-1 text-xs text-slate-500">
      متابعة المهام المجدولة والربط
    </p>
  </button>
</section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-5 space-y-4">
  <div className="flex items-center justify-between">
    <h2 className="text-xl font-bold">أنظمة الشركة</h2>
    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
بيانات تشغيلية تجريبية    </span>
  </div>

  <input
  value={searchTerm}
  onChange={(event) => setSearchTerm(event.target.value)}
  placeholder="ابحث عن نظام أو قسم..."
  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-400"
/>

  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => setFilter("all")}
      className={`rounded-full px-4 py-2 text-sm font-medium ${
        filter === "all"
          ? "bg-slate-900 text-white"
          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      }`}
    >
      الكل
    </button>

    <button
      onClick={() => setFilter("active")}
      className={`rounded-full px-4 py-2 text-sm font-medium ${
        filter === "active"
          ? "bg-green-600 text-white"
          : "bg-green-50 text-green-700 hover:bg-green-100"
      }`}
    >
      يعمل
    </button>

    <button
      onClick={() => setFilter("warning")}
      className={`rounded-full px-4 py-2 text-sm font-medium ${
        filter === "warning"
          ? "bg-yellow-500 text-white"
          : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100"
      }`}
    >
      يحتاج متابعة
    </button>

    <button
      onClick={() => setFilter("down")}
      className={`rounded-full px-4 py-2 text-sm font-medium ${
        filter === "down"
          ? "bg-red-600 text-white"
          : "bg-red-50 text-red-700 hover:bg-red-100"
      }`}
    >
      متوقف
    </button>
  </div>
</div>

{filteredSystems.length > 0 ? (
  <div className="grid gap-4 md:grid-cols-2">
    {filteredSystems.map((system) => (
      <SystemCard
        key={system.id}
        system={system}
        onOpen={setSelectedSystem}
      />
    ))}
  </div>
) : (
  <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
    لا توجد أنظمة مطابقة للبحث الحالي.
  </div>
)}
</div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">التنبيهات</h2>

              <div className="mt-4 space-y-3">
                {alerts.map((alert, index) => (
                  <div key={index} className="rounded-2xl bg-orange-50 p-4 text-sm text-orange-800">
                    {alert}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
  <h2 className="text-xl font-bold">آخر الأنشطة</h2>

  <div className="mt-4 space-y-4">
    {activities.map((activity) => (
      <div key={activity.id} className="flex gap-3">
        <div
  className={`mt-1 h-3 w-3 rounded-full ${getActivityDotStyle(
    activity.type
  )}`}
></div>

        <div>
          <p className="text-sm font-medium text-slate-900">
            {activity.title}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {activity.time}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">الموظفين</h2>

              <div className="mt-4 space-y-3">
                {employees.map((employee) => (
                  <div key={employee.id} className="rounded-2xl border border-slate-200 p-4">
                    <h3 className="font-bold">{employee.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {employee.role} - {employee.department}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
<SystemDetailsModal
  system={selectedSystem}
  onClose={() => setSelectedSystem(null)}
/>
      </div>
    </main>
  );
}