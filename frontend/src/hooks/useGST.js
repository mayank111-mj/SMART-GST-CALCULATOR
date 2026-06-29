import { useState } from 'react';
import { DEFAULT_GST_RATE } from '../constants/gstRates';
import { CALC_MODES } from '../constants/appConstants';
import { calculateGST } from '../utils/gstCalculator';
import { validateAmount } from '../utils/validation';
import { getHistory, saveToHistory } from '../utils/storage';

export const useGST = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState(DEFAULT_GST_RATE);
  const [mode, setMode] = useState(CALC_MODES.EXCLUSIVE);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(getHistory);

  const handleCalculate = () => {
    const validation = validateAmount(amount);

    if (!validation.valid) {
      setError(validation.message);
      setResult(null);
      return;
    }

    const calculated = calculateGST(amount, rate, mode);
    setResult(calculated);
    setError('');

    const entry = {
      id: Date.now(),
      amount: Number(amount),
      rate,
      mode,
      ...calculated,
      timestamp: new Date().toISOString(),
    };

    setHistory(saveToHistory(entry));
  };

  const handleReset = () => {
    setAmount('');
    setRate(DEFAULT_GST_RATE);
    setMode(CALC_MODES.EXCLUSIVE);
    setResult(null);
    setError('');
  };

  return {
    amount,
    setAmount,
    rate,
    setRate,
    mode,
    setMode,
    result,
    error,
    history,
    handleCalculate,
    handleReset,
  };
};
