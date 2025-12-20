export const fetchCryptos = async () => {
  const res = await fetch(
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10&page=1'
  );
  if (!res.ok) {
    throw new Error('Ошибка при загрузке криптовалют');
  }
  return res.json();
};
