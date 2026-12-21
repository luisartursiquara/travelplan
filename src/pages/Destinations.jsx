
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDestinations } from '../services/destinationService.js';
import DestinationCard from '../components/DestinationCard.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';

function Destinations() {
  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDestinations()
      .then(data => setDestinations(data))
      .catch(() => {
        setError('Erro ao carregar os destinos.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch =
      destination.name.toLowerCase().includes(search.toLowerCase()) ||
      destination.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'Todas' || destination.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="container">
      <h1>Explorar destinos</h1>

      <p>Encontra o destino ideal para a tua próxima viagem.</p>

      <div className="filters">
        <input
          type="text"
          placeholder="Pesquisar destino ou país..."
          aria-label="Pesquisar destino ou país"
          value={search}
          onChange={event => setSearch(event.target.value)}
        />

        <select
          aria-label="Filtrar por categoria"
          value={category}
          onChange={event => setCategory(event.target.value)}
        >
          <option>Todas</option>
          <option>Cultura</option>
          <option>História</option>
          <option>Praia</option>
          <option>Cidade</option>
          <option>Natureza</option>
        </select>
      </div>

      {loading && (
        <FeedbackMessage message="carregando destinos..." />
      )}

      <FeedbackMessage message={error} type="error" />

      {!loading && !error && filteredDestinations.length === 0 && (
        <FeedbackMessage message="Nenhum destino encontrado." />
      )}

      <div className="destination-grid">
        {filteredDestinations.map(destination => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            onDetails={id => navigate(`/destinos/${id}`)}
          />
        ))}
      </div>
    </main>
  );
}

export default Destinations;
