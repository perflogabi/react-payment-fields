/**
 * Valida um número de cartão de crédito usando o algoritmo de Luhn
 * @param cardNumber - Número do cartão (pode conter espaços e hífens)
 * @returns true se o número for válido, false caso contrário
 */
export function isValidLuhn(cardNumber: string): boolean {
  // 1. Limpeza: Remove todos os caracteres não numéricos
  const cleaned = cardNumber.replace(/\D/g, '');

  // Verifica se há pelo menos 2 dígitos
  if (cleaned.length < 2) {
    return false;
  }

  // 2. Inversão e Conversão: Inverte a string e converte cada dígito em número
  const digits = cleaned.split('').reverse().map(Number);

  // 3. Duplicação: Dobra o valor de cada segundo dígito (contando a partir da direita)
  // 4. Subtração (Se > 9): Se o dígito dobrado for maior que 9, subtrai 9
  const processed = digits.map((digit, index) => {
    if (index % 2 === 1) {
      // Segundo dígito (índice ímpar após inversão)
      const doubled = digit * 2;
      return doubled > 9 ? doubled - 9 : doubled;
    }
    return digit;
  });

  // 5. Soma Total: Soma todos os dígitos
  const sum = processed.reduce((acc, digit) => acc + digit, 0);

  // 6. Verificação: Se a soma total for divisível por 10, o número é válido
  return sum % 10 === 0;
}

