import { PhoneLength } from '../const';

export function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, '');

  if (!digits) {
    return '';
  }

  if (
    value.startsWith('+7') ||
    digits === '7' ||
    digits === '8' ||
    (digits.length > PhoneLength.FullNumber &&
      (digits.startsWith('7') || digits.startsWith('8')))
  ) {
    digits = digits.slice(1);
  }

  digits = digits.slice(0, PhoneLength.FullNumber);

  let phone = '+7';

  if (digits.length > 0) {
    phone += ` (${digits.slice(0, PhoneLength.OperatorCode)}`;
  }

  if (digits.length > PhoneLength.OperatorCode) {
    phone += `) ${digits.slice(
      PhoneLength.OperatorCode,
      PhoneLength.FirstGroup,
    )}`;
  }

  if (digits.length > PhoneLength.FirstGroup) {
    phone += `-${digits.slice(
      PhoneLength.FirstGroup,
      PhoneLength.SecondGroup,
    )}`;
  }

  if (digits.length > PhoneLength.SecondGroup) {
    phone += `-${digits.slice(
      PhoneLength.SecondGroup,
      PhoneLength.FullNumber,
    )}`;
  }

  return phone;
}
