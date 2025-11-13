import { detectCardBrand, getCardBrandName } from '../cardBrand';

describe('detectCardBrand', () => {
  it('should detect Visa cards', () => {
    expect(detectCardBrand('4111 1111 1111 1111')).toBe('visa');
    expect(detectCardBrand('4')).toBe('visa');
    expect(detectCardBrand('4000 0000 0000 0002')).toBe('visa');
  });

  it('should detect Mastercard cards', () => {
    expect(detectCardBrand('5555 5555 5555 4444')).toBe('mastercard');
    expect(detectCardBrand('5100 0000 0000 0008')).toBe('mastercard');
    expect(detectCardBrand('2221 0000 0000 0009')).toBe('mastercard');
    expect(detectCardBrand('2720 0000 0000 0005')).toBe('mastercard');
  });

  it('should detect American Express cards', () => {
    expect(detectCardBrand('3782 822463 10005')).toBe('amex');
    expect(detectCardBrand('34')).toBe('amex');
    expect(detectCardBrand('37')).toBe('amex');
  });

  it('should detect Discover cards', () => {
    expect(detectCardBrand('6011 1111 1111 1117')).toBe('discover');
    expect(detectCardBrand('622126')).toBe('discover');
    expect(detectCardBrand('65')).toBe('discover');
    expect(detectCardBrand('64')).toBe('discover');
  });

  it('should return unknown for unrecognized cards', () => {
    expect(detectCardBrand('1234')).toBe('unknown');
    expect(detectCardBrand('')).toBe('unknown');
    expect(detectCardBrand('9999 9999 9999 9999')).toBe('unknown');
  });

  it('should handle empty strings', () => {
    expect(detectCardBrand('')).toBe('unknown');
  });
});

describe('getCardBrandName', () => {
  it('should return correct brand names', () => {
    expect(getCardBrandName('visa')).toBe('Visa');
    expect(getCardBrandName('mastercard')).toBe('Mastercard');
    expect(getCardBrandName('amex')).toBe('American Express');
    expect(getCardBrandName('discover')).toBe('Discover');
    expect(getCardBrandName('unknown')).toBe('');
  });
});



