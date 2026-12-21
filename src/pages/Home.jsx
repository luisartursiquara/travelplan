
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDestinations } from '../services/destinationService.js';
import Button from '../components/Button.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';

function Home() {
  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDestinations()
      .then(data => {
        setDestinations(data.filter(item => item.featured));
      })
      .catch(() => {
        setError('Erro ao carregar os destinos.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <section className="welcome">
        <span className="logo">✈ TravelPlan</span>

        <h1>A sua próxima aventura começa aqui!</h1>

        <p>
          Explore novos destinos, guarde os seus favoritos
          e planeje viagens inesquecíveis.
        </p>

        <Button
          onClick={() => navigate('/destinos')}
          title="Consultar todos os destinos"
        >
          Explorar destinos
        </Button>
      </section>

      <section className="container">
        <h2>Destinos em destaque</h2>

        {loading && (
          <FeedbackMessage message="carregando destinos..." />
        )}

        <FeedbackMessage message={error} type="error" />

        <div className="destination-grid">
          {destinations.map(destination => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onDetails={id => navigate(`/destinos/${id}`)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
