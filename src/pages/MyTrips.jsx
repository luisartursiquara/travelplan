
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import Button from '../components/Button.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { formatCurrency } from '../utils/formatCurrency';

function MyTrips() {
  const navigate = useNavigate();
  const { favorites, removeFavorite } = useFavorites();

  const [message, setMessage] = useState('');

  const totalPrice = favorites.reduce(
    (total, destination) => total + destination.price,
    0
  );

  function handleRemove(id) {
    removeFavorite(id);
    setMessage('Destino removido com sucesso!');
  }

  return (
    <main className="container">
      <h1>Minhas viagens</h1>

      <p>Consulte e organize os seus destinos favoritos.</p>

      <div className="trip-summary">
        <p>Destinos guardados: {favorites.length}</p>
        <p>Orçamento estimado: {formatCurrency(totalPrice)}</p>
      </div>

      <FeedbackMessage message={message} type="success" />

      {favorites.length === 0 && (
        <>
          <FeedbackMessage message="Ainda não possui destinos favoritos." />

          <Button onClick={() => navigate('/destinos')}>
            Explorar destinos
          </Button>
        </>
      )}

      <div className="destination-grid">
        {favorites.map(destination => (
          <div className="favorite-item" key={destination.id}>
            <DestinationCard
              destination={destination}
              onDetails={id => navigate(`/destinos/${id}`)}
            />

            <Button
              variant="danger"
              onClick={() => handleRemove(destination.id)}
              title="Remover este destino dos favoritos"
            >
              Remover
            </Button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default MyTrips;
