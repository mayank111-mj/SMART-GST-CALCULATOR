import {
  HiOutlineCurrencyRupee,
  HiOutlineReceiptTax,
  HiOutlineScale,
  HiOutlineOfficeBuilding,
  HiOutlineLocationMarker,
  HiOutlineCash,
} from 'react-icons/hi';
import ResultCard from './ResultCard';

const RESULT_FIELDS = [
  { key: 'baseAmount', label: 'Base Amount', icon: HiOutlineCurrencyRupee },
  { key: 'gstAmount', label: 'GST Amount', icon: HiOutlineReceiptTax },
  { key: 'cgst', label: 'CGST', icon: HiOutlineScale },
  { key: 'sgst', label: 'SGST', icon: HiOutlineOfficeBuilding },
  { key: 'igst', label: 'IGST', icon: HiOutlineLocationMarker },
  { key: 'totalAmount', label: 'Total Amount', icon: HiOutlineCash, highlight: true },
];

function GSTResult({ result }) {
  if (!result) return null;

  return (
    <div className="mt-8">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">Calculation Result</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RESULT_FIELDS.map((field) => (
          <ResultCard
            key={field.key}
            icon={field.icon}
            label={field.label}
            value={result[field.key]}
            highlight={field.highlight}
          />
        ))}
      </div>
    </div>
  );
}

export default GSTResult;
