import { ShieldCheck } from 'lucide-react';
import { formatNumber, formatPercent } from '../utils/steelCalculator';

export default function BreakEvenPanel({ result }) {
  const isSafe = result.breakEvenSpread >= 0;

  return (
    <section className="rounded-lg border border-steel-100 bg-white p-5 shadow-panel">
      <div className="mb-4 flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-steel-700" aria-hidden="true" />
        <h2 className="text-lg font-semibold text-steel-900">保本销售价</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg border border-steel-100 bg-steel-50 p-3">
          <p className="text-xs text-steel-500">当前销售单价</p>
          <p className="mt-1 text-lg font-semibold text-steel-900">{formatNumber(result.salesIncomePerTon)} 元/吨</p>
        </div>
        <div className="rounded-lg border border-steel-100 bg-steel-50 p-3">
          <p className="text-xs text-steel-500">保本销售单价</p>
          <p className="mt-1 text-lg font-semibold text-steel-900">{formatNumber(result.breakEvenSalePrice)} 元/吨</p>
        </div>
        <div className={`rounded-lg border p-3 ${isSafe ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}>
          <p className="text-xs text-steel-500">高于保本价</p>
          <p className={`mt-1 text-lg font-semibold ${isSafe ? 'text-emerald-700' : 'text-red-700'}`}>
            {formatNumber(result.breakEvenSpread)} 元/吨
          </p>
        </div>
        <div className={`rounded-lg border p-3 ${isSafe ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}>
          <p className="text-xs text-steel-500">安全边际</p>
          <p className={`mt-1 text-lg font-semibold ${isSafe ? 'text-emerald-700' : 'text-red-700'}`}>
            {formatPercent(result.safetyMargin)}
          </p>
        </div>
      </div>
    </section>
  );
}
