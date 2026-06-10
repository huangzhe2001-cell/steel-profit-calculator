import { useMemo, useState } from 'react';
import BreakEvenPanel from './components/BreakEvenPanel';
import OrderForm from './components/OrderForm';
import PaymentRiskPanel from './components/PaymentRiskPanel';
import RiskAlert from './components/RiskAlert';
import SensitivityPanel from './components/SensitivityPanel';
import SummaryPanel from './components/SummaryPanel';
import { getSteelTypePreset } from './data/steelTypes';
import {
  calculateSteelProfit,
  getPaymentRisk,
  getPriceSensitivity,
  getRiskAlerts,
  validateOrder,
} from './utils/steelCalculator';

const initialOrder = {
  customerName: '华东建材贸易有限公司',
  steelType: '镀锌镁板',
  specification: '1.0*1250*C',
  quantity: 120,
  purchasePrice: 4180,
  salePrice: 4320,
  transportFee: 45,
  loadingFee: 12,
  storageFee: 8,
  otherFee: 1200,
  paymentDays: 45,
  annualCapitalRate: 5,
  taxRate: 13,
};

export default function App() {
  const [order, setOrder] = useState(initialOrder);

  const result = useMemo(() => calculateSteelProfit(order), [order]);
  const errors = useMemo(() => validateOrder(order), [order]);
  const alerts = useMemo(() => getRiskAlerts(order, result), [order, result]);
  const preset = useMemo(() => getSteelTypePreset(order.steelType), [order.steelType]);
  const paymentRisk = useMemo(() => getPaymentRisk(order.paymentDays), [order.paymentDays]);
  const sensitivity = useMemo(() => getPriceSensitivity(order), [order]);

  function handleChange(name, value) {
    setOrder((current) => ({
      ...current,
      [name]: value,
    }));
  }

  return (
    <main className="min-h-screen bg-steel-50 text-steel-900">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 rounded-lg border border-steel-100 bg-white px-5 py-5 shadow-panel">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold text-steel-500">钢材贸易内部测算工具</p>
              <h1 className="mt-1 text-2xl font-bold tracking-normal text-steel-900 sm:text-3xl">钢材利润计算器</h1>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-steel-600 sm:grid-cols-3">
              <span className="rounded-md bg-steel-50 px-3 py-2">本地状态</span>
              <span className="rounded-md bg-steel-50 px-3 py-2">自动计算</span>
              <span className="rounded-md bg-steel-50 px-3 py-2">无后端依赖</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(300px,1.15fr)_minmax(320px,0.95fr)_minmax(320px,0.9fr)]">
          <OrderForm order={order} errors={errors} preset={preset} onChange={handleChange} />
          <div className="space-y-5">
            <SummaryPanel result={result} />
            <BreakEvenPanel result={result} />
          </div>
          <div className="space-y-5">
            <PaymentRiskPanel risk={paymentRisk} paymentDays={order.paymentDays} />
            <RiskAlert alerts={alerts} />
            <SensitivityPanel scenarios={sensitivity} />
          </div>
        </div>
      </div>
    </main>
  );
}
