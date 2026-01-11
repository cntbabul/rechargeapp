import RechargeFlow from './components/RechargeFlow';

export default function Home() {
  return (
    <main>
      <div className="container">
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', color: '#a855f7', fontWeight: 'bold' }}>
            Fast & Secure
          </h3>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', margin: '0.5rem 0' }}>
            Mobile Recharge
          </h1>
        </header>
        <RechargeFlow />
      </div>
    </main>
  );
}
