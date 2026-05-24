import {
  attendanceRecords,
  automations,
  customers,
  invoices,
  supportTickets,
  type SystemItem,
  type SystemStatus,
} from "../data/dashboardData";

type SystemDetailsModalProps = {
  system: SystemItem | null;
  onClose: () => void;
};

type TableColumn = {
  key: string;
  label: string;
  isBadge?: boolean;
};

type TableRow = Record<string, string>;

function getStatusText(status: SystemStatus) {
  if (status === "active") return "يعمل";
  if (status === "warning") return "يحتاج متابعة";
  return "متوقف";
}

function getStatusStyle(status: SystemStatus) {
  if (status === "active") return "bg-green-100 text-green-700";
  if (status === "warning") return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}

function getValueBadgeStyle(value: string) {
  if (
    value === "حاضر" ||
    value === "مدفوعة" ||
    value === "مغلقة" ||
    value === "ناجح" ||
    value === "عميل نشط"
  ) {
    return "bg-green-100 text-green-700";
  }

  if (
    value === "ناقص ساعات" ||
    value === "معلقة" ||
    value === "قيد المعالجة" ||
    value === "متابعة" ||
    value === "عرض سعر"
  ) {
    return "bg-yellow-100 text-yellow-700";
  }

  if (
    value === "غائب" ||
    value === "متأخرة" ||
    value === "مفتوحة" ||
    value === "متوقف"
  ) {
    return "bg-red-100 text-red-700";
  }

  return "bg-slate-100 text-slate-700";
}

function getWorkHours(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;

  const [inHour, inMinute] = checkIn.split(":").map(Number);
  const [outHour, outMinute] = checkOut.split(":").map(Number);

  const inTotalMinutes = inHour * 60 + inMinute;
  const outTotalMinutes = outHour * 60 + outMinute;

  const diffMinutes = outTotalMinutes - inTotalMinutes;

  if (diffMinutes <= 0) return 0;

  return diffMinutes / 60;
}

function getAttendanceStatus(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return "غائب";

  const hours = getWorkHours(checkIn, checkOut);

  if (hours >= 8) return "حاضر";
  return "ناقص ساعات";
}

function DataTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: TableColumn[];
  rows: TableRow[];
}) {
  return (
    <div className="mt-6 rounded-3xl border border-slate-200 p-5">
      <h3 className="mb-4 text-lg font-bold text-slate-900">{title}</h3>

      {/* عرض الجوال */}
      <div className="space-y-3 md:hidden">
        {rows.map((row, index) => (
          <div key={index} className="rounded-2xl bg-slate-50 p-4 text-sm">
            <div className="space-y-3">
              {columns.map((column) => (
                <div key={column.key} className="flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">{column.label}</p>

                  {column.isBadge ? (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getValueBadgeStyle(
                        row[column.key]
                      )}`}
                    >
                      {row[column.key]}
                    </span>
                  ) : (
                    <p className="font-medium text-slate-900">{row[column.key]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* عرض الكمبيوتر */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 md:block">
        <div
          className="grid bg-slate-100 px-4 py-3 text-xs font-bold text-slate-500"
          style={{
            gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
          }}
        >
          {columns.map((column) => (
            <p key={column.key}>{column.label}</p>
          ))}
        </div>

        {rows.map((row, index) => (
          <div
            key={index}
            className="grid border-t border-slate-200 px-4 py-4 text-sm"
            style={{
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
            }}
          >
            {columns.map((column) =>
              column.isBadge ? (
                <span
                  key={column.key}
                  className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${getValueBadgeStyle(
                    row[column.key]
                  )}`}
                >
                  {row[column.key]}
                </span>
              ) : (
                <p key={column.key} className="font-medium text-slate-900">
                  {row[column.key]}
                </p>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderSystemData(system: SystemItem) {
  if (system.category === "attendance") {
    const rows = attendanceRecords.map((record) => {
      const hours = getWorkHours(record.checkIn, record.checkOut);
      const status = getAttendanceStatus(record.checkIn, record.checkOut);

      return {
        employee: record.employee,
        checkIn: record.checkIn || "-",
        checkOut: record.checkOut || "-",
        hours: hours > 0 ? `${hours.toFixed(1)} ساعة` : "-",
        status,
      };
    });

    return (
      <DataTable
        title="سجل الحضور اليوم"
        columns={[
          { key: "employee", label: "الموظف" },
          { key: "checkIn", label: "الحضور" },
          { key: "checkOut", label: "الانصراف" },
          { key: "hours", label: "الساعات" },
          { key: "status", label: "الحالة", isBadge: true },
        ]}
        rows={rows}
      />
    );
  }

  if (system.category === "support") {
    const rows = supportTickets.map((ticket) => ({
      id: ticket.id,
      issue: ticket.issue,
      priority: ticket.priority,
      status: ticket.status,
    }));

    return (
      <DataTable
        title="تذاكر الدعم الفني"
        columns={[
          { key: "id", label: "رقم التذكرة" },
          { key: "issue", label: "المشكلة" },
          { key: "priority", label: "الأولوية" },
          { key: "status", label: "الحالة", isBadge: true },
        ]}
        rows={rows}
      />
    );
  }

  if (system.category === "billing") {
    const rows = invoices.map((invoice) => ({
      id: invoice.id,
      customer: invoice.customer,
      amount: invoice.amount,
      status: invoice.status,
    }));

    return (
      <DataTable
        title="آخر الفواتير"
        columns={[
          { key: "id", label: "رقم الفاتورة" },
          { key: "customer", label: "العميل" },
          { key: "amount", label: "المبلغ" },
          { key: "status", label: "الحالة", isBadge: true },
        ]}
        rows={rows}
      />
    );
  }

  if (system.category === "customers") {
    const rows = customers.map((customer) => ({
      name: customer.name,
      contact: customer.contact,
      stage: customer.stage,
    }));

    return (
      <DataTable
        title="العملاء والفرص"
        columns={[
          { key: "name", label: "العميل" },
          { key: "contact", label: "جهة التواصل" },
          { key: "stage", label: "المرحلة", isBadge: true },
        ]}
        rows={rows}
      />
    );
  }

  const rows = automations.map((automation) => ({
    task: automation.task,
    lastRun: automation.lastRun,
    status: automation.status,
  }));

  return (
    <DataTable
      title="مهام الأتمتة"
      columns={[
        { key: "task", label: "المهمة" },
        { key: "lastRun", label: "آخر تشغيل" },
        { key: "status", label: "الحالة", isBadge: true },
      ]}
      rows={rows}
    />
  );
}

export function SystemDetailsModal({ system, onClose }: SystemDetailsModalProps) {
  if (!system) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">{system.department}</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">{system.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 hover:bg-slate-200"
          >
            إغلاق
          </button>
        </div>

        <p className="mt-4 leading-8 text-slate-600">{system.description}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-slate-500">الحالة</p>
            <span
              className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                system.status
              )}`}
            >
              {getStatusText(system.status)}
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-slate-500">عدد المستخدمين</p>
            <p className="mt-2 text-xl font-bold">{system.users}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-slate-500">آخر تحديث</p>
            <p className="mt-2 font-bold">{system.lastUpdate}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-slate-500">مصدر البيانات</p>
            <p className="mt-2 font-bold">بيانات تجريبية</p>
          </div>
        </div>

        {renderSystemData(system)}
      </div>
    </div>
  );
}