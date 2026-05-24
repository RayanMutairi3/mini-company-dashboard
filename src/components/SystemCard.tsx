import type { SystemItem, SystemStatus } from "../data/dashboardData";

type SystemCardProps = {
  system: SystemItem;
  onOpen: (system: SystemItem) => void;
};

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

export function SystemCard({ system, onOpen }: SystemCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold">{system.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{system.department}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
            system.status
          )}`}
        >
          {getStatusText(system.status)}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-slate-500">المستخدمين</p>
          <p className="mt-1 font-bold">{system.users}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-slate-500">آخر تحديث</p>
          <p className="mt-1 font-bold">{system.lastUpdate}</p>
        </div>
      </div>

      <button
        onClick={() => onOpen(system)}
        className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
      >
        فتح النظام
      </button>
    </div>
  );
}