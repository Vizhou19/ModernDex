import { useQuery, useMutation } from "@tanstack/react-query";

async function fetchPokemon(nameId) {
  const pokemonUrl = `https://pokeapi.co/api/v2/pokemon/${nameId}`;
  const res = await fetch(pokemonUrl, {
    headers: {
      "Cache-Control": "max-age=2592000", // * Tells the browser to keep it for a day.
    },
  });
  if (!res.ok) throw new Error("Pokemon not found");
  return res.json();
}

function usePokemon(nameId) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["pokemon", nameId],
    queryFn: () => fetchPokemon(nameId),
    enabled: Boolean(nameId) && String(nameId).trim() !== "",
  });

  return { data, isLoading, error };
}
export default usePokemon;
