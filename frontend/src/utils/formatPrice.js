export const formatPrice = (value) => {
  if (!value || Number(value) === 0) return 'Free';
  return `$${Number(value)}`;
};
