export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getWeekStartDate = (date: Date = new Date()): string => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return formatDate(d);
};

export const getDayOfWeek = (date: Date): number => {
  const day = date.getDay();
  return day === 0 ? 6 : day - 1;
};

export const aggregateIngredients = (ingredients: Array<{ item: string; quantity: number; unit: string }>): Array<{ item: string; quantity: number; unit: string }> => {
  const map = new Map<string, { quantity: number; unit: string }>();
  
  for (const ing of ingredients) {
    const key = `${ing.item.toLowerCase()}|${ing.unit}`;
    const existing = map.get(key);
    if (existing) {
      existing.quantity += ing.quantity;
    } else {
      map.set(key, { quantity: ing.quantity, unit: ing.unit });
    }
  }
  
  return Array.from(map.entries()).map(([key, value]) => ({
    item: key.split('|')[0],
    quantity: value.quantity,
    unit: value.unit,
  }));
};
