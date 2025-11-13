# @gabisdev/payment-fields

<div align="center">

![npm version](https://img.shields.io/npm/v/@gabisdev/payment-fields?style=flat-square)
![npm downloads](https://img.shields.io/npm/dm/@gabisdev/payment-fields?style=flat-square)
![license](https://img.shields.io/npm/l/@gabisdev/payment-fields?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=flat-square&logo=storybook&logoColor=white)

**React/TypeScript library of payment components with Luhn validation, automatic formatting, and credit card brand detection**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

## ✨ Features

- 💳 **Credit Card Field** with automatic formatting (groups of 4 digits)
- ✅ **Luhn Algorithm Validation** for credit card numbers
- 🎯 **Automatic Brand Detection** (Visa, Mastercard, American Express, Discover)
- 🎨 **Styled Components** for easy customization
- 📱 **Responsive Design** with modern UI/UX
- ♿ **Accessible** with ARIA labels and keyboard navigation
- 📚 **Fully Documented** with Storybook
- 🔒 **TypeScript** for type safety
- 🚀 **Zero Dependencies** (except React and styled-components)

## 📦 Installation

```bash
npm install @gabisdev/payment-fields
# or
yarn add @gabisdev/payment-fields
```

## 🚀 Quick Start

```tsx
import React, { useState } from 'react';
import { CreditCardField } from '@gabisdev/payment-fields';

function App() {
  const [cardNumber, setCardNumber] = useState('');

  return (
    <CreditCardField
      value={cardNumber}
      onChange={setCardNumber}
      placeholder="1234 5678 9012 3456"
    />
  );
}
```

## 📖 Usage

### CreditCardField

The main component for credit card number input with automatic formatting and validation.

```tsx
import { CreditCardField } from '@gabisdev/payment-fields';

<CreditCardField
  value={cardNumber}
  onChange={(value) => setCardNumber(value)}
  placeholder="1234 5678 9012 3456"
  error={customError}
  disabled={false}
/>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | **Required.** Current value of the field |
| `onChange` | `(value: string) => void` | - | **Required.** Callback when value changes |
| `error` | `string` | - | Custom error message |
| `disabled` | `boolean` | `false` | Disable the input field |
| `placeholder` | `string` | `"1234 5678 9012 3456"` | Placeholder text |
| `className` | `string` | - | Additional CSS class |
| `id` | `string` | - | HTML id attribute |
| `name` | `string` | - | HTML name attribute |

### Utilities

#### isValidLuhn

Validates a credit card number using the Luhn algorithm.

```tsx
import { isValidLuhn } from '@gabisdev/payment-fields';

const isValid = isValidLuhn('4111 1111 1111 1111'); // true
```

#### detectCardBrand

Detects the credit card brand from the number.

```tsx
import { detectCardBrand, getCardBrandName } from '@gabisdev/payment-fields';

const brand = detectCardBrand('4111 1111 1111 1111'); // 'visa'
const name = getCardBrandName(brand); // 'Visa'
```

Supported brands:
- `visa` - Visa
- `mastercard` - Mastercard
- `amex` - American Express
- `discover` - Discover
- `unknown` - Unknown/Undetected

## 🎨 Styling

The components use `styled-components` and can be customized by passing a `className` prop or by using CSS-in-JS solutions.

## 📚 Documentation

Full documentation and interactive examples are available in Storybook:

```bash
npm run storybook
```

Then open [http://localhost:6006](http://localhost:6006)

## 🧪 Testing

```bash
npm test
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development mode (watch)
npm start

# Run Storybook
npm run storybook

# Build library
npm run build

# Run tests
npm test

# Lint code
npm run lint
```

## 📝 Example

See the `example/` directory for a complete usage example.

```bash
cd example
npm install
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Gabriela Florêncio**

## 🙏 Acknowledgments

- [TSDX](https://tsdx.io/) for the amazing library scaffolding
- [Storybook](https://storybook.js.org/) for documentation
- [Luhn Algorithm](https://en.wikipedia.org/wiki/Luhn_algorithm) for validation

---


