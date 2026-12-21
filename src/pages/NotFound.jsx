
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';

function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <main className="not-found">
      <span className="error-emoji">🧭</span>

      <h1>404</h1>

      <h2>Parece que se perdeu!</h2>

      <p>A página que procura não existe.</p>

      <p>Endereço solicitado: {location.pathname}</p>

      <Button
        onClick={() => navigate('/')}
        title="Regressar à página inicial"
      >
        Voltar ao início
      </Button>
    </main>
  );
}

export default NotFound;
