
export async function getDestinations() {
  const response = await fetch('/data/destinations.json');

  if (!response.ok) {
    throw new Error('Erro ao carregar os destinos.');
  }

  return await response.json();
}
