// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** Text for a transaction or block: how far it is from counting as final. */
export function confirmationLabel(status, confirmations, required) {
  if (status === 'pending') return 'Pending';
  if (status !== 'confirmed') return 'Not found: dropped or replaced';
  return confirmations >= required ? 'Confirmed' : `${confirmations}/${required} confirmations`;
}
