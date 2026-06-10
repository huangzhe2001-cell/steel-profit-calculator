import { ClipboardList } from 'lucide-react';

function BooleanTag({ active, activeText, inactiveText }) {
  return (
    <span
      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
        active ? 'bg-sky-100 text-sky-800' : 'bg-steel-100 text-steel-600'
      }`}
    >
      {active ? activeText : inactiveText}
    </span>
  );
}

export default function SteelPresetPanel({ preset }) {
  return (
    <div className="mt-5 rounded-lg border border-steel-100 bg-steel-50 p-4">
      <div className="mb-3 flex items-center gap-2">
        <ClipboardList className="h-4 w-4 text-steel-700" aria-hidden="true" />
        <h3 className="text-sm font-semibold text-steel-900">品类常见参数</h3>
      </div>
      <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
        <div>
          <p className="text-xs text-steel-500">常见计价单位</p>
          <p className="mt-1 font-semibold text-steel-900">{preset.unit}</p>
        </div>
        <div>
          <p className="text-xs text-steel-500">卷板属性</p>
          <div className="mt-1">
            <BooleanTag active={preset.isCoil} activeText="常见卷板" inactiveText="非常见卷板" />
          </div>
        </div>
        <div>
          <p className="text-xs text-steel-500">报价口径</p>
          <div className="mt-1">
            <BooleanTag active={preset.quoteBySpec} activeText="按规格报价" inactiveText="非规格报价" />
          </div>
        </div>
      </div>
      <p className="mt-3 border-t border-steel-100 pt-3 text-sm leading-6 text-steel-600">{preset.note}</p>
    </div>
  );
}
