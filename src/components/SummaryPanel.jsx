import { BadgeCheck, BadgeX, Calculator } from 'lucide-react';
import ResultCard from './ResultCard';
import { formatCurrency, formatNumber, formatPercent } from '../utils/steelCalculator';

export default function SummaryPanel({ result }) {
  const isProfit = result.netProfit >= 0;
  const statusClass = isProfit ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700';
  const StatusIcon = isProfit ? BadgeCheck : BadgeX;

  const cards = [
    { label: '销售总额', value: formatCurrency(result.salesTotal) },
    { label: '采购总额', value: formatCurrency(result.purchaseTotal) },
    { label: '毛利', value: formatCurrency(result.grossProfit), tone: result.grossProfit >= 0 ? 'positive' : 'negative' },
    { label: '总费用', value: formatCurrency(result.totalFees), tone: 'muted' },
    { label: '资金成本', value: formatCurrency(result.capitalCost), tone: 'muted' },
    { label: '总净利润', value: formatCurrency(result.netProfit), tone: isProfit ? 'positive' : 'negative' },
    { label: '利润率', value: formatPercent(result.profitRate), tone: result.profitRate >= 0 ? 'positive' : 'negative' },
  ];

  const breakdown = [
    { label: '每吨采购成本', value: `${formatNumber(result.purchaseCostPerTon)} 元/吨` },
    { label: '每吨销售收入', value: `${formatNumber(result.salesIncomePerTon)} 元/吨` },
    { label: '每吨物流成本', value: `${formatNumber(result.logisticsCostPerTon)} 元/吨` },
    { label: '每吨资金成本', value: `${formatNumber(result.capitalCostPerTon)} 元/吨` },
    {
      label: '每吨净利润',
      value: `${formatNumber(result.profitPerTon)} 元/吨`,
      tone: result.profitPerTon >= 0 ? 'positive' : 'negative',
    },
    {
      label: '总净利润',
      value: formatCurrency(result.netProfit),
      tone: isProfit ? 'positive' : 'negative',
    },
  ];

  return (
    <section className="rounded-lg border border-steel-100 bg-white p-5 shadow-panel">
      <div className="mb-5 flex flex-col gap-3 border-b border-steel-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-steel-700" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-steel-900">利润测算结果</h2>
          </div>
          <p className="mt-1 text-sm text-steel-500">费用不含税额扣减，仅作为订单报价利润参考。</p>
        </div>
        <div className={`inline-flex w-fit items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${statusClass}`}>
          <StatusIcon className="h-4 w-4" aria-hidden="true" />
          {result.status}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cards.map((card) => (
          <ResultCard key={card.label} {...card} />
        ))}
      </div>

      <div className="mt-5 border-t border-steel-100 pt-5">
        <h3 className="mb-3 text-sm font-semibold text-steel-900">订单利润拆解</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {breakdown.map((card) => (
            <ResultCard key={card.label} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
