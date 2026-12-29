export const searchPokemon = (query) => {

    const formattedPokemon = {
        "mr-mime": ["Mr. Mime", "mr mime", "mr. mime", "mr-mime"],
        "mr-rime": ["Mr. Rime", "mr rime", "mr. rime", "mr-rime"],
        "ho-oh": ["Ho-Oh", "ho oh", "ho-oh"],
        "porygon-z": ["Porygon-Z", "porygon z", "porygon-z"],
        "jangmo-o": ["Jangmo-o", "jangmo o", "jangmo-o"],
        "hakamo-o": ["Hakamo-o", "hakamo o", "hakamo-o"],
        "kommo-o": ["Kommo-o", "kommo o", "kommo-o"],
        "mime-jr": ["Mime Jr", "mime jr", "mime-jr", "Mime JR"],
        "tapu-koko": ["Tapu Koko", "tapu koko", "tapu-koko", "Tapu-Koko"],
        "tapu-lele": ["Tapu Lele", "tapu lele", "tapu-lele", "Tapu-Lele"],
        "tapu-bulu": ["Tapu Bulu", "tapu bulu", "tapu-bulu", "Tapu-Bulu"],
        "tapu-fini": ["Tapu Fini", "tapu fini", "tapu-fini", "Tapu-Fini"],
        "wo-chien": ["Wo-Chien", "wo chien", "wo-chien", "Wo-Chien"],
        "chien-pao": ["Chien-Pao", "Chien Pao", "chien pao", "chien-pao"],
        "ting-lu": ["Ting-Lu", "ting lu", "ting-lu", "Ting-Lu"],
        "chi-yu": ["Chi-Yu", "chi yu", "chi-yu", "Chi-Yu"],
        "roaring-moon": ["Roaring Moon", "roaring moon", "roaring-moon", "Roaring-Moon"],
        "iron-valiant": ["Iron Valiant", "iron valiant", "iron-valiant", "Iron-Valiant"],
        "walking-wake": ["Walking Wake", "walking wake", "walking-wake", "Walking-Wake"],
        "iron-leaves": ["Iron Leaves", "iron leaves", "iron-leaves", "Iron-Leaves"],
        "gouging-fire": ["Gouging Fire", "gouging fire", "gouging-fire", "Gouging-Fire"],
        "raging-bolt": ["Raging Bolt", "raging bolt", "raging-bolt", "Raging-Bolt"],
        "iron-boulder": ["Iron Boulder", "iron boulder", "iron-boulder", "Iron-Boulder"],
        "iron-crown": ["Iron Crown", "iron crown", "iron-crown", "Iron-Crown"],
    };

    const matchedPokemon = Object.keys(formattedPokemon).find(key => formattedPokemon[key].includes(query));

    if (matchedPokemon) {
        return matchedPokemon;
    }

    return query;
}