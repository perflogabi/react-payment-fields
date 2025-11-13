import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { isValidLuhn } from './utils/luhn';
import { detectCardBrand, getCardBrandName, CardBrand } from './utils/cardBrand';

export interface CreditCardFieldProps {
  /** Valor do campo */
  value: string;
  /** Callback chamado quando o valor muda */
  onChange: (value: string) => void;
  /** Mensagem de erro customizada */
  error?: string;
  /** Se o campo está desabilitado */
  disabled?: boolean;
  /** Placeholder do campo */
  placeholder?: string;
  /** Classe CSS adicional */
  className?: string;
  /** ID do campo */
  id?: string;
  /** Nome do campo */
  name?: string;
}

const FieldContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const StyledInput = styled.input<{ hasError: boolean; disabled?: boolean }>`
  width: 100%;
  padding: 0.75rem;
  padding-right: ${props => (props.disabled ? '0.75rem' : '3rem')};
  border: 1px solid ${props => (props.hasError ? '#dc3545' : '#ced4da')};
  border-radius: 0.25rem;
  font-size: 1rem;
  font-family: 'Courier New', monospace;
  letter-spacing: 0.1em;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;

  &:focus {
    outline: none;
    border-color: ${props => (props.hasError ? '#dc3545' : '#80bdff')};
    box-shadow: 0 0 0 0.2rem
      ${props =>
        props.hasError
          ? 'rgba(220, 53, 69, 0.25)'
          : 'rgba(0, 123, 255, 0.25)'};
  }

  &:disabled {
    background-color: #e9ecef;
    cursor: not-allowed;
  }

  &::placeholder {
    color: #6c757d;
    letter-spacing: normal;
  }
`;

const BrandIcon = styled.div<{ brand: CardBrand }>`
  position: absolute;
  right: 0.75rem;
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  color: #6c757d;
  pointer-events: none;
`;

const ErrorMessage = styled.span`
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

const BrandName = styled.span`
  font-size: 0.75rem;
  color: #6c757d;
  margin-left: 0.5rem;
`;

/**
 * Formata o número do cartão em grupos de 4 dígitos
 * @param value - Valor a ser formatado
 * @returns Valor formatado
 */
function formatCardNumber(value: string): string {
  // Remove todos os caracteres não numéricos
  const cleaned = value.replace(/\D/g, '');

  // Limita a 16 dígitos (ou 15 para Amex)
  const maxLength = cleaned.startsWith('37') || cleaned.startsWith('34') ? 15 : 16;
  const limited = cleaned.slice(0, maxLength);

  // Formata em grupos de 4 dígitos
  const formatted = limited.match(/.{1,4}/g)?.join(' ') || limited;

  return formatted;
}

/**
 * Componente de campo de entrada para número de cartão de crédito
 * com validação Luhn, formatação automática e detecção de bandeira
 */
export const CreditCardField: React.FC<CreditCardFieldProps> = ({
  value,
  onChange,
  error: externalError,
  disabled = false,
  placeholder = '1234 5678 9012 3456',
  className,
  id,
  name,
}) => {
  const [internalError, setInternalError] = useState<string>('');
  const [cardBrand, setCardBrand] = useState<CardBrand>('unknown');

  // Detecta a bandeira quando o valor muda
  useEffect(() => {
    const brand = detectCardBrand(value);
    setCardBrand(brand);
  }, [value]);

  // Valida o número quando ele tem 16 ou 15 dígitos (Amex)
  useEffect(() => {
    const cleaned = value.replace(/\D/g, '');
    const expectedLength = cardBrand === 'amex' ? 15 : 16;

    if (cleaned.length === expectedLength && cleaned.length >= 13) {
      if (!isValidLuhn(value)) {
        setInternalError('Número de cartão inválido');
      } else {
        setInternalError('');
      }
    } else if (cleaned.length > 0 && cleaned.length < expectedLength) {
      setInternalError('');
    }
  }, [value, cardBrand]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      const formatted = formatCardNumber(inputValue);
      onChange(formatted);
    },
    [onChange]
  );

  const error = externalError || internalError;
  const brandName = getCardBrandName(cardBrand);

  // Ícones simples para as bandeiras (em produção, use SVGs ou imagens)
  const getBrandIcon = () => {
    switch (cardBrand) {
      case 'visa':
        return '💳';
      case 'mastercard':
        return '💳';
      case 'amex':
        return '💳';
      case 'discover':
        return '💳';
      default:
        return null;
    }
  };

  const inputId = id || `credit-card-field-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = `${inputId}-error`;
  const brandId = `${inputId}-brand`;

  return (
    <FieldContainer className={className}>
      <InputWrapper>
        <StyledInput
          type="text"
          inputMode="numeric"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          hasError={!!error}
          id={inputId}
          name={name}
          maxLength={19} // 16 dígitos + 3 espaços
          aria-label="Número do cartão de crédito"
          aria-invalid={!!error}
          aria-describedby={error ? errorId : brandName ? brandId : undefined}
          aria-disabled={disabled}
          autoComplete="cc-number"
        />
        {!disabled && cardBrand !== 'unknown' && (
          <BrandIcon brand={cardBrand} id={brandId} aria-label={`Bandeira detectada: ${brandName}`}>
            {getBrandIcon()}
            {brandName && <BrandName aria-hidden="true">{brandName}</BrandName>}
          </BrandIcon>
        )}
      </InputWrapper>
      {error && (
        <ErrorMessage id={errorId} role="alert" aria-live="polite">
          {error}
        </ErrorMessage>
      )}
    </FieldContainer>
  );
};

