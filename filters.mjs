export const formatId = id => String(id).padStart(3, '0');
export function filterPokemons(pokemons, query = '', type = '') {
  const term = query.trim().toLowerCase().replace(/^#/, '');
  return pokemons.filter(p => {
    const match = !term || (/^\d+$/.test(term) ? p.id === Number(term) : p.name.toLowerCase().includes(term));
    return match && (!type || p.types.includes(type));
  });
}
