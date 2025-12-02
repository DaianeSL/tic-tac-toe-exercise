export const genNewWinConditions = (size: number) => {
  const emptyMap = Array.from({ length: size }).fill("");
  const diagonal1 = emptyMap.map((_, i) => i * (size + 1));
  const diagonal2 = emptyMap.map((_, i) => (i + 1) * (size - 1));

  const horizontals = emptyMap.map((_, row) =>
    emptyMap.map((_, collumn) => row * size + collumn)
  );

  const verticals = emptyMap.map((_, row) =>
    emptyMap.map((_, collumn) => collumn * size + row)
  );

  return [[diagonal1], [diagonal2], horizontals, verticals].flat();
};
