
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDestinations } from '../services/destinationService.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
import Button from '../components/Button.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { formatCurrency } from '../utils/formatCurrency';

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setMessage('');
    setDestination(null);

    getDestinations()
      .then(data => {
        const result = data.find(item => item.id === Number(id));

        if (result) {
          setDestination(result);
        } else {
          setError('Destino não encontrado.');
        }
      })
      .catch(() => {
        setError('Erro ao carregar o destino.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  function handleFavorite() {
    if (isFavorite(destination.id)) {
      removeFavorite(destination.id);
      setMessage('Destino removido dos favoritos!');
    } else {
      addFavorite(destination);
      setMessage('Destino adicionado aos favoritos!');
    }
  }

  if (loading) {
    return (
      <main className="container">
        <FeedbackMessage message="A carregar destino..." />
      </main>
    );
  }

  if (error || !destination) {
    return (
      <main className="container">
        <FeedbackMessage
          message={error || 'Destino não encontrado.'}
          type="error"
        />

        <Button onClick={() => navigate('/destinos')}>
          Voltar aos destinos
        </Button>
      </main>
    );
  }

  return (
    <main className="container">
      <Button
        variant="secondary"
        onClick={() => navigate('/destinos')}
        title="Regressar à lista de destinos"
      >
        ← Voltar aos destinos
      </Button>

      <article className="details-card">
        <div className="details-image">
          {destination.emoji}
        </div>

        <span className="category">
          {destination.category}
        </span>

        <h1>{destination.name}</h1>

        <h2>{destination.country}</h2>

        <p>{destination.description}</p>

        <div className="details-info">
          <p>Continente: {destination.continent}</p>
          <p>Duração: {destination.duration} dias</p>
          <p>Preço estimado: {formatCurrency(destination.price)}</p>
        </div>

        <Button
          onClick={handleFavorite}
          variant={isFavorite(destination.id) ? 'danger' : 'primary'}
          title="Gerir destino nos favoritos"
        >
          {isFavorite(destination.id)
            ? 'Remover dos favoritos'
            : '♡ Adicionar aos favoritos'}
        </Button>

        <FeedbackMessage message={message} type="success" />
      </article>
    </main>
  );
}

export default DestinationDetails;
