import { formatCurrency } from '../../utils/formatter';
import Card from '../Common/Card';

function HistoryCard({ history }) {
  if (!history.length) return null;

  return (
    <Card className="mt-6">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">Recent Calculations</h3>
      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-sm"
          >
            <div>
              <p className="font-medium text-slate-800">
                {formatCurrency(item.amount)} @ {item.rate}%
              </p>
              <p className="text-xs text-slate-500 capitalize">
                {item.mode} &middot; Total {formatCurrency(item.totalAmount)}
              </p>
            </div>
            <span className="text-xs text-slate-400">
              {new Date(item.timestamp).toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default HistoryCard;
