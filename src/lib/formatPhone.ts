// Customers recognise the local 0800 format, while wa.me needs the 234 country code.
export function formatNigerianPhone(internationalNumber: string): string {
  const local = internationalNumber.replace(/^234/, '0');
  return local.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3');
}
