import { GST_RATES } from '../../constants/gstRates';
import { CALC_MODES } from '../../constants/appConstants';
import Input from '../Common/Input';
import Button from '../Common/Button';

function GSTForm({
  amount,
  setAmount,
  rate,
  setRate,
  mode,
  setMode,
  error,
  onCalculate,
  onReset,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-5">
        <Input
          id="amount"
          label="Amount (₹)"
          type="number"
          min="0"
          step="0.01"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          error={error}
          aria-required="true"
        />

        <div>
          <label htmlFor="gst-rate" className="mb-1.5 block text-sm font-medium text-slate-700">
            GST Rate
          </label>
          <select
            id="gst-rate"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            {GST_RATES.map((r) => (
              <option key={r} value={r}>
                {r}%
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-slate-700">Calculation Type</legend>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="calc-mode"
                value={CALC_MODES.EXCLUSIVE}
                checked={mode === CALC_MODES.EXCLUSIVE}
                onChange={() => setMode(CALC_MODES.EXCLUSIVE)}
                className="h-4 w-4 border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-slate-700">Exclusive → Inclusive</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="calc-mode"
                value={CALC_MODES.INCLUSIVE}
                checked={mode === CALC_MODES.INCLUSIVE}
                onChange={() => setMode(CALC_MODES.INCLUSIVE)}
                className="h-4 w-4 border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-slate-700">Inclusive → Exclusive</span>
            </label>
          </div>
        </fieldset>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button type="submit" className="sm:flex-1">
            Calculate GST
          </Button>
          <Button type="button" variant="secondary" onClick={onReset} className="sm:flex-1">
            Reset
          </Button>
        </div>
      </div>
    </form>
  );
}

export default GSTForm;
