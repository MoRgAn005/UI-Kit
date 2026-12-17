export function formatPrice(price, language) {
  return new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}
