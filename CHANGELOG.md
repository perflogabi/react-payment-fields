# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-11-12

### Added
- Initial release of `@gabisdev/payment-fields`
- `CreditCardField` component with automatic formatting
- Luhn algorithm validation for credit card numbers
- Automatic card brand detection (Visa, Mastercard, American Express, Discover)
- Storybook documentation with multiple examples
- TypeScript support with full type definitions
- Styled-components for styling
- Accessibility features (ARIA labels, keyboard navigation)
- Unit tests for Luhn algorithm and card brand detection
- Example playground in `/example` directory
- Comprehensive README with usage examples

### Features
- Automatic formatting of card numbers (groups of 4 digits)
- Real-time validation using Luhn algorithm
- Visual brand detection with icons
- Error handling and custom error messages
- Disabled state support
- Responsive design
- Zero dependencies (except React and styled-components)

[0.1.0]: https://github.com/gabisdev/react-payment-fields/releases/tag/v0.1.0




