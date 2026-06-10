import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

const alertStyle = {
  success: {
    icon: CheckCircle2,
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  info: {
    icon: Info,
    className: 'border-sky-200 bg-sky-50 text-sky-800',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  error: {
    icon: XCircle,
    className: 'border-red-200 bg-red-50 text-red-700',
  },
};

export default function RiskAlert({ alerts }) {
  return (
    <section className="rounded-lg border border-steel-100 bg-white p-5 shadow-panel">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-steel-900">报价建议</h2>
        <p className="mt-1 text-sm text-steel-500">根据每吨利润、利润率、账期和物流费用自动提示。</p>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const style = alertStyle[alert.level] ?? alertStyle.info;
          const Icon = style.icon;

          return (
            <div key={alert.message} className={`flex gap-3 rounded-md border p-3 text-sm ${style.className}`}>
              <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{alert.message}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
