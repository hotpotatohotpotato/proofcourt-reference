import { createRoot } from 'react-dom/client';

function Hero() {
  return <header><h1>Northwind Studio</h1><p>We design calm, fast websites.</p></header>;
}

function Pricing() {
  return (
    <section>
      <h2>Plans</h2>
      <ul><li><strong>Starter</strong> $9</li><li><strong>Pro plan</strong> $29</li></ul>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<><Hero /><Pricing /></>);
