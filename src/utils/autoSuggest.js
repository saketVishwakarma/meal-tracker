export const suggestGrams = ({
  remaining,
  macroPer100g
}) => {
  if (!remaining || remaining <= 0) return null;
  if (!macroPer100g || macroPer100g <= 0) return null;

  const grams = (remaining / macroPer100g) * 100;

  // round to nearest 5g (realistic)
  return Math.round(grams / 5) * 5;
};
