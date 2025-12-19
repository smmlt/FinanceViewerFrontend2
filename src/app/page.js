import { fetchCryptos } from '../../utils/api';

export default async function HomePage() {
  const data = await fetchCryptos();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Crypto Viewer</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
