export const formatPokemonName = (name) => {
  const specialCases = {
    "mr-mime": "Mr. Mime",
    "mr-rime": "Mr. Rime",
    "ho-oh": "Ho-Oh",
    "porygon-z": "Porygon-Z",
    "jangmo-o": "Jangmo-o",
    "hakamo-o": "Hakamo-o",
    "kommo-o": "Kommo-o",
    "mime-jr": "Mime Jr",
    "tapu-koko": "Tapu Koko",
    "tapu-lele": "Tapu Lele",
    "tapu-bulu": "Tapu Bulu",
    "tapu-fini": "Tapu Fini",
    "wo-chien": "Wo-Chien",
    "chien-pao": "Chien-Pao",
    "ting-lu": "Ting-Lu",
    "chi-yu": "Chi-Yu",
    "roaring-moon": "Roaring Moon",
    "iron-valiant": "Iron Valiant",
    "walking-wake": "Walking Wake",
    "iron-leaves": "Iron Leaves",
    "gouging-fire": "Gouging Fire",
    "raging-bolt": "Raging Bolt",
    "iron-boulder": "Iron Boulder",
    "iron-crown": "Iron Crown",
  };

  if (specialCases[name]) return specialCases[name];

  const reversedName = name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .toReversed()
    .join(" ");

  if (reversedName.trim().split(/\s+/).length === 2) {
    return reversedName;
  }

  const specialFormCases = [
    "-mega",
    "-mega-x",
    "-mega-y",
    "-mega-z",
    "-gmax"
  ]

  const [first, second, ...rest] = reversedName.split(" ");

  if (specialFormCases.some(form => name.includes(form))) {
    return [second, ...rest, first].join(" ");
  }

  return [...rest, second, first].join(" ");
};
