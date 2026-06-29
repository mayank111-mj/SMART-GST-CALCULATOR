import { formatCurrency } from '../../utils/formatter';

function ResultCard({ icon: Icon, label, value, highlight = false }) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-shadow duration-200 hover:shadow-card-hover ${
        highlight
          ? 'border-primary/20 bg-indigo-50/50'
          : 'border-slate-100 bg-white shadow-card'
      }`}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={20} />
      </div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p
        className={`mt-1 text-xl font-bold ${
          highlight ? 'text-primary' : 'text-slate-900'
        }`}
      >
        {formatCurrency(value)}
      </p>
    </div>
  );
}

export default ResultCard;
