const BASE = 'https://pokeapi.co/api/v2/pokemon';
export async function getJSON(url, fetcher = fetch) {
  const response = await fetcher(url);
  if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
  return response.json();
}
export function normalizePokemon(data) {
  return { id: data.id, name: data.name, types: data.types.map(t => t.type.name),
    image: data.sprites.other?.['official-artwork']?.front_default ?? data.sprites.front_default,
    height: data.height / 10, weight: data.weight / 10,
    stats: data.stats.map(s => ({ name: s.stat.name, value: s.base_stat })) };
}
export async function getPokemons(onProgress = () => {}, fetcher = fetch) {
  const index = await getJSON(`${BASE}?limit=151&offset=0`, fetcher);
  const result = [];
  // Limita a concorrência para não disparar 151 requisições de uma vez.
  for (let i = 0; i < index.results.length; i += 12) {
    const batch = await Promise.all(index.results.slice(i, i + 12).map(async p => normalizePokemon(await getJSON(p.url, fetcher))));
    result.push(...batch); onProgress(result.length, index.results.length);
  }
  return result.sort((a,b) => a.id - b.id);
}
