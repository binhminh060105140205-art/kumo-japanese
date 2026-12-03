export function selectedCategories(category) {
  const categories = Array.isArray(category) ? category : [category];
  if (categories.includes("all")) return [];
  return categories.filter(Boolean);
}

export function toggleCategory(category, value) {
  if (value === "all") return [];
  const selected = selectedCategories(category);
  return selected.includes(value)
    ? selected.filter(item => item !== value)
    : [...selected, value];
}
