export function getProductName(product, t) {
  return t('products.' + product.id + '.name', { defaultValue: product.title });
}

export function getProductDescription(product, t) {
  return t('products.' + product.id + '.description', { defaultValue: product.description });
}
