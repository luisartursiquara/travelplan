
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="brand">
        ✈ TravelPlan
      </NavLink>

      <nav className="navigation">
        <NavLink to="/" end>
          Início
        </NavLink>

        <NavLink to="/destinos">
          Destinos
        </NavLink>

        <NavLink to="/minhas-viagens">
          Minhas viagens
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
