import { TrendingDown, TrendingUp } from 'lucide-react';
import { formatCurrency, formatNumber } from '../utils/steelCalculator';

export default function SensitivityPanel({ scenarios }) {
  return (
    <section className="rounded-lg border border-steel-100 bg-white p-5 shadow-panel">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-steel-900">价格变动模拟</h2>
        <p className="mt-1 text-sm text-steel-500">按 10 元/吨变动，观察订单净利润影响。</p>
      </div>
      <div className="space-y-3">
        {scenarios.map((scenario) => {
          const isPositive = scenario.profitChange >= 0;
          const Icon = isPositive ? TrendingUp : TrendingDown;

          return (
            <div key={scenario.key} className="rounded-lg border border-steel-100 bg-steel-50 p-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-steel-800">{scenario.label}</p>
                <Icon className={`h-4 w-4 shrink-0 ${isPositive ? 'text-emerald-600' : 'text-red-600'}`} aria-hidden="true" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-xs text-steel-500">利润变化</p>
                  <p className={`mt-1 font-semibold ${isPositive ? 'text-emerald-700' : 'text-red-700'}`}>
                    {formatCurrency(scenario.profitChange)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-steel-500">每吨变化</p>
                  <p className={`mt-1 font-semibold ${isPositive ? 'text-emerald-700' : 'text-red-700'}`}>
                    {formatNumber(scenario.profitPerTonChange)} 元/吨
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
