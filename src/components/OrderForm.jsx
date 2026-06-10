import { steelTypes } from '../data/steelTypes';
import SteelPresetPanel from './SteelPresetPanel';

const fields = [
  { name: 'customerName', label: '客户名称', type: 'text', placeholder: '例如：华东建材贸易有限公司' },
  { name: 'steelType', label: '钢材品类', type: 'select' },
  { name: 'specification', label: '规格型号', type: 'text', placeholder: '例如：HRB400E Φ18 / 1.0*1250*C' },
  { name: 'quantity', label: '数量（吨）', type: 'number', step: '0.01' },
  { name: 'purchasePrice', label: '采购单价（元/吨）', type: 'number', step: '0.01' },
  { name: 'salePrice', label: '销售单价（元/吨）', type: 'number', step: '0.01' },
  { name: 'transportFee', label: '运输费（元/吨）', type: 'number', step: '0.01' },
  { name: 'loadingFee', label: '装卸费（元/吨）', type: 'number', step: '0.01' },
  { name: 'storageFee', label: '仓储费（元/吨）', type: 'number', step: '0.01' },
  { name: 'otherFee', label: '其他杂费（元）', type: 'number', step: '0.01' },
  { name: 'paymentDays', label: '账期天数', type: 'number', step: '1' },
  { name: 'annualCapitalRate', label: '年化资金成本率（%）', type: 'number', step: '0.01' },
  { name: 'taxRate', label: '税率（%）', type: 'number', step: '0.01' },
];

function Field({ field, value, error, onChange }) {
  const baseClass =
    'mt-2 w-full rounded-md border bg-white px-3 py-2.5 text-sm text-steel-900 outline-none transition focus:border-steel-700 focus:ring-2 focus:ring-steel-300';
  const errorClass = error ? 'border-red-300 bg-red-50' : 'border-steel-100';

  return (
    <label className="block">
      <span className="text-sm font-medium text-steel-700">{field.label}</span>
      {field.type === 'select' ? (
        <select
          className={`${baseClass} ${errorClass}`}
          value={value}
          onChange={(event) => onChange(field.name, event.target.value)}
        >
          {steelTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      ) : (
        <input
          className={`${baseClass} ${errorClass}`}
          type={field.type}
          min={field.type === 'number' ? '0' : undefined}
          step={field.step}
          placeholder={field.placeholder}
          value={value}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      )}
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
    </label>
  );
}

export default function OrderForm({ order, errors, preset, onChange }) {
  return (
    <section className="rounded-lg border border-steel-100 bg-white p-5 shadow-panel">
      <div className="mb-5 flex flex-col gap-1 border-b border-steel-100 pb-4">
        <h2 className="text-lg font-semibold text-steel-900">基础订单信息</h2>
        <p className="text-sm text-steel-500">录入报价、费用、账期和税率，右侧自动生成利润测算。</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={order[field.name]}
            error={errors[field.name]}
            onChange={onChange}
          />
        ))}
      </div>

      <SteelPresetPanel preset={preset} />
    </section>
  );
}
