import { HiOutlineLightBulb } from 'react-icons/hi';

function FormulaCard() {
  return (
    <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
      <div className="mb-3 flex items-center gap-2">
        <HiOutlineLightBulb className="text-primary" size={22} />
        <h3 className="text-lg font-semibold text-slate-900">GST Formula</h3>
      </div>

      <div className="space-y-4 text-sm text-slate-700">
        <div>
          <p className="mb-1 font-medium text-slate-900">Exclusive (GST added on top)</p>
          <ul className="ml-4 list-disc space-y-1 text-slate-600">
            <li>GST = Amount × Rate / 100</li>
            <li>Total = Amount + GST</li>
          </ul>
        </div>

        <div>
          <p className="mb-1 font-medium text-slate-900">Inclusive (GST included in amount)</p>
          <ul className="ml-4 list-disc space-y-1 text-slate-600">
            <li>Base = Amount / (1 + Rate / 100)</li>
            <li>GST = Amount − Base</li>
          </ul>
        </div>

        <div>
          <p className="mb-1 font-medium text-slate-900">Tax Split</p>
          <ul className="ml-4 list-disc space-y-1 text-slate-600">
            <li>CGST = GST / 2 (intra-state)</li>
            <li>SGST = GST / 2 (intra-state)</li>
            <li>IGST = GST (inter-state)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FormulaCard;
