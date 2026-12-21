
function Footer() {
  return (
    <footer className="footer">
      <h3>✈ TravelPlan</h3>

      <p>Explore o mundo. Planeje a sua aventura.</p>

      <p>
        © {new Date().getFullYear()} TravelPlan.
        Todos os direitos reservados.
      </p>

      <small>
        Projeto académico — MVP de Desenvolvimento
        Front-end Avançado.
      </small>
    </footer>
  );
}

export default Footer;
