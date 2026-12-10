// wa.me needs 234..., but people know the number as 0800...
export function formatNigerianPhone(internationalNumber: string): string {
  const local = internationalNumber.replace(/^234/, '0');
  return local.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3');
}
