import 'react-app-polyfill/ie11';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { CreditCardField } from '../.';

const App = () => {
  const [cardNumber, setCardNumber] = React.useState('');

  return (
    <div style={{ padding: '2rem', maxWidth: '500px' }}>
      <h1>Exemplo de Uso - Payment Fields</h1>
      <p>Teste o componente CreditCardField:</p>
      <CreditCardField
        value={cardNumber}
        onChange={setCardNumber}
        placeholder="1234 5678 9012 3456"
      />
      <div style={{ marginTop: '1rem', padding: '1rem', background: '#f5f5f5', borderRadius: '4px' }}>
        <strong>Valor digitado:</strong> {cardNumber || '(vazio)'}
      </div>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
