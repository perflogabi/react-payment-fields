import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { CreditCardField, CreditCardFieldProps } from '../src/CreditCardField';

const meta: Meta<typeof CreditCardField> = {
  title: 'Payment Fields/CreditCardField',
  component: CreditCardField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Componente de campo de entrada para número de cartão de crédito com validação Luhn, formatação automática e detecção de bandeira.',
      },
    },
  },
  argTypes: {
    value: {
      control: 'text',
      description: 'Valor do campo',
    },
    onChange: {
      action: 'changed',
      description: 'Callback chamado quando o valor muda',
    },
    error: {
      control: 'text',
      description: 'Mensagem de erro customizada',
    },
    disabled: {
      control: 'boolean',
      description: 'Se o campo está desabilitado',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder do campo',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CreditCardField>;

// Componente wrapper para controlar o estado
const CreditCardFieldWrapper: React.FC<Partial<CreditCardFieldProps>> = (
  props
) => {
  const [value, setValue] = useState(props.value || '');

  return (
    <div style={{ width: '400px' }}>
      <CreditCardField
        {...props}
        value={value}
        onChange={(newValue) => {
          setValue(newValue);
          props.onChange?.(newValue);
        }}
      />
    </div>
  );
};

/**
 * Estado padrão do componente, mostrando a funcionalidade de formatação automática.
 * O campo formata automaticamente o número em grupos de 4 dígitos enquanto o usuário digita.
 */
export const Default: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Exemplo com um número de cartão válido (Visa).
 * O algoritmo de Luhn valida o número e a bandeira é detectada automaticamente.
 */
export const ValidNumber: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '4111 1111 1111 1111', // Número de teste válido do Visa
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Exemplo com um número de cartão inválido.
 * O componente exibe uma mensagem de erro quando o número não passa na validação Luhn.
 */
export const InvalidNumber: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '4111 1111 1111 1112', // Número inválido
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Estado desabilitado do componente.
 * O campo não pode ser editado quando está desabilitado.
 */
export const DisabledState: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '4111 1111 1111 1111',
    disabled: true,
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Exemplo com detecção de bandeira Mastercard.
 * O componente detecta automaticamente a bandeira e exibe o ícone correspondente.
 */
export const DetectedFlagMastercard: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '5555 5555 5555 4444', // Número de teste válido do Mastercard
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Exemplo com detecção de bandeira American Express.
 * O componente detecta automaticamente a bandeira e ajusta o formato (15 dígitos).
 */
export const DetectedFlagAmex: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '3782 822463 10005', // Número de teste válido do Amex
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Exemplo com erro customizado.
 * Você pode passar uma mensagem de erro personalizada através da prop `error`.
 */
export const CustomError: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '4111 1111 1111 1111',
    error: 'Este cartão não é aceito',
    placeholder: '1234 5678 9012 3456',
  },
};

/**
 * Exemplo com campo vazio e placeholder customizado.
 */
export const WithCustomPlaceholder: Story = {
  render: (args) => <CreditCardFieldWrapper {...args} />,
  args: {
    value: '',
    placeholder: 'Digite o número do seu cartão',
  },
};

