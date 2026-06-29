export const validateAmount = (amount) => {
  if (amount === '' || amount === null || amount === undefined) {
    return { valid: false, message: 'Please enter an amount' };
  }

  const num = Number(amount);

  if (isNaN(num)) {
    return { valid: false, message: 'Please enter a valid number' };
  }

  if (num <= 0) {
    return { valid: false, message: 'Amount must be greater than zero' };
  }

  return { valid: true, message: '' };
};
