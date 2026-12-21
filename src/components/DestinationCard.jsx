
import Button from './Button.jsx';
import { formatCurrency } from '../utils/formatCurrency';

function DestinationCard({ destination, onDetails }) {
  return (
    <article className="destination-card">
      <div className="destination-image">
        {destination.emoji}
      </div>

      <div className="destination-content">
        <span className="category">
          {destination.category}
        </span>

        <h2>{destination.name}</h2>

        <p>{destination.country}</p>

        <p>{destination.description}</p>

        <div className="destination-info">
          <span>{destination.duration} dias</span>
          <strong>{formatCurrency(destination.price)}</strong>
        </div>

        <Button
          onClick={() => onDetails(destination.id)}
          title="Consultar informações sobre o destino"
        >
          Ver detalhes
        </Button>
      </div>
    </article>
  );
}

export default DestinationCard;
