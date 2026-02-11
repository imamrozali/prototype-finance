/**
 * Round a number to 2 decimal places
 * @param amount - number to round
 * @returns rounded number
 */
export function roundMoney(amount: number): string {
  if (typeof amount !== "number" || isNaN(amount)) return "0.00";
  return (Math.round(amount * 100) / 100).toFixed(2);
}
