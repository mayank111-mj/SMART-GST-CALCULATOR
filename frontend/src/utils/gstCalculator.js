const round = (num) => Math.round(num * 100) / 100;

/**
 * Calculate GST breakdown for exclusive or inclusive amounts.
 * @param {number} amount - Input amount
 * @param {number} rate - GST rate percentage
 * @param {'exclusive'|'inclusive'} mode - Calculation mode
 */
export const calculateGST = (amount, rate, mode) => {
  const numAmount = Number(amount);
  const numRate = Number(rate);

  if (mode === 'exclusive') {
    const gstAmount = round((numAmount * numRate) / 100);
    const totalAmount = round(numAmount + gstAmount);

    return {
      baseAmount: round(numAmount),
      gstAmount,
      cgst: round(gstAmount / 2),
      sgst: round(gstAmount / 2),
      igst: gstAmount,
      totalAmount,
    };
  }

  const baseAmount = round(numAmount / (1 + numRate / 100));
  const gstAmount = round(numAmount - baseAmount);

  return {
    baseAmount,
    gstAmount,
    cgst: round(gstAmount / 2),
    sgst: round(gstAmount / 2),
    igst: gstAmount,
    totalAmount: round(numAmount),
  };
};
