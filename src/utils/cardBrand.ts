/**
 * Tipos de bandeiras de cartão suportadas
 */
export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'unknown';

/**
 * Detecta a bandeira do cartão com base nos primeiros dígitos
 * @param cardNumber - Número do cartão (pode conter espaços e hífens)
 * @returns A bandeira detectada ou 'unknown'
 */
export function detectCardBrand(cardNumber: string): CardBrand {
  // Remove caracteres não numéricos
  const cleaned = cardNumber.replace(/\D/g, '');

  if (cleaned.length === 0) {
    return 'unknown';
  }

  const firstDigit = cleaned[0];
  const firstTwoDigits = cleaned.substring(0, 2);
  const firstFourDigits = cleaned.substring(0, 4);

  // Visa: começa com 4
  if (firstDigit === '4') {
    return 'visa';
  }

  // Mastercard: 51-55 ou 2221-2720
  if (
    (firstTwoDigits >= '51' && firstTwoDigits <= '55') ||
    (firstFourDigits >= '2221' && firstFourDigits <= '2720')
  ) {
    return 'mastercard';
  }

  // American Express: 34 ou 37
  if (firstTwoDigits === '34' || firstTwoDigits === '37') {
    return 'amex';
  }

  // Discover: 6011, 622126-622925, 624000-626999, 628200-628899, 64, 65
  const firstSixDigits = cleaned.substring(0, 6);
  if (
    firstFourDigits === '6011' ||
    (firstSixDigits >= '622126' && firstSixDigits <= '622925') ||
    (firstSixDigits >= '624000' && firstSixDigits <= '626999') ||
    (firstSixDigits >= '628200' && firstSixDigits <= '628899') ||
    firstTwoDigits === '64' ||
    firstTwoDigits === '65'
  ) {
    return 'discover';
  }

  return 'unknown';
}

/**
 * Retorna o nome formatado da bandeira
 */
export function getCardBrandName(brand: CardBrand): string {
  const names: Record<CardBrand, string> = {
    visa: 'Visa',
    mastercard: 'Mastercard',
    amex: 'American Express',
    discover: 'Discover',
    unknown: '',
  };
  return names[brand];
}

