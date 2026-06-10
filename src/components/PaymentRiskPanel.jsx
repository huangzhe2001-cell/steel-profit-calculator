import { Clock3 } from 'lucide-react';

const riskClass = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
  danger: 'border-red-200 bg-red-50 text-red-700',
};

export default function PaymentRiskPanel({ risk, paymentDays }) {
  return (
    <section className="rounded-lg border border-steel-100 bg-white p-5 shadow-panel">
      <div className="mb-4 flex items-center gap-2">
        <Clock3 className="h-5 w-5 text-steel-700" aria-hidden="true" />
        <h2 className="text-lg font-semibold text-steel-900">账期风险分析</h2>
      </div>
      <div className={`rounded-lg border p-4 ${riskClass[risk.tone]}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium">当前账期</p>
            <p className="mt-1 text-2xl font-semibold tracking-normal">{paymentDays} 天</p>
          </div>
          <span className="rounded-md bg-white/70 px-3 py-1 text-sm font-semibold">{risk.label}</span>
        </div>
        <p className="mt-3 text-sm leading-6">{risk.description}</p>
      </div>
    </section>
  );
}
