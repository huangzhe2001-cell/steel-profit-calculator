export default function ResultCard({ label, value, tone = 'default', subLabel }) {
  const toneClass = {
    default: 'border-steel-100 bg-white text-steel-900',
    positive: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    negative: 'border-red-200 bg-red-50 text-red-700',
    muted: 'border-steel-100 bg-steel-50 text-steel-800',
  }[tone];

  return (
    <div className={`rounded-lg border p-4 ${toneClass}`}>
      <p className="text-sm font-medium text-steel-500">{label}</p>
      <p className="mt-2 break-words text-2xl font-semibold tracking-normal">{value}</p>
      {subLabel ? <p className="mt-1 text-xs text-steel-500">{subLabel}</p> : null}
    </div>
  );
}
