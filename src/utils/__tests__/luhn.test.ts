import { isValidLuhn } from '../luhn';

describe('isValidLuhn', () => {
  it('should validate correct Visa card number', () => {
    expect(isValidLuhn('4111 1111 1111 1111')).toBe(true);
    expect(isValidLuhn('4111111111111111')).toBe(true);
  });

  it('should validate correct Mastercard number', () => {
    expect(isValidLuhn('5555 5555 5555 4444')).toBe(true);
    expect(isValidLuhn('5555555555554444')).toBe(true);
  });

  it('should validate correct American Express number', () => {
    expect(isValidLuhn('3782 822463 10005')).toBe(true);
    expect(isValidLuhn('378282246310005')).toBe(true);
  });

  it('should reject invalid card numbers', () => {
    expect(isValidLuhn('4111 1111 1111 1112')).toBe(false);
    expect(isValidLuhn('1234 5678 9012 3456')).toBe(false);
    expect(isValidLuhn('1234 5678 9012 3457')).toBe(false);
  });

  it('should handle empty strings', () => {
    expect(isValidLuhn('')).toBe(false);
  });

  it('should handle strings with less than 2 digits', () => {
    expect(isValidLuhn('1')).toBe(false);
  });

  it('should ignore non-numeric characters', () => {
    expect(isValidLuhn('4111-1111-1111-1111')).toBe(true);
    expect(isValidLuhn('4111.1111.1111.1111')).toBe(true);
  });

  it('should validate Discover card numbers', () => {
    expect(isValidLuhn('6011 1111 1111 1117')).toBe(true);
  });
});



