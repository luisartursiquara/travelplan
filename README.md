
# ✈️ TravelPlan — Planejador de Viagens

## Sobre o projeto

O TravelPlan é uma aplicação web desenvolvida como
MVP da disciplina de Desenvolvimento Front-end
Avançado da PUC-Rio.

A aplicação tem como objetivo facilitar o planeamento
de viagens, permitindo explorar destinos turísticos,
consultar informações, guardar destinos favoritos
e calcular um orçamento estimado.

## Funcionalidades

- Apresentação de destinos em destaque.
- Consulta de destinos turísticos.
- Pesquisa por nome do destino ou país.
- Filtragem por categoria.
- Consulta de informações detalhadas dos destinos.
- Adição e remoção de destinos favoritos.
- Cálculo automático do orçamento estimado.
- Persistência dos favoritos através do localStorage.
- Mensagens de carregamento, sucesso e erro.
- Página personalizada de erro 404.
- Interface responsiva.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM
- Context API
- LocalStorage
- JSON
- Git e GitHub

## Conceitos de React aplicados

- Componentização e reutilização de componentes.
- Passagem de propriedades (props).
- Gestão de estados com useState.
- Gestão de efeitos com useEffect.
- Partilha de estados através da Context API.
- Renderização condicional.
- Navegação com React Router.
- Hooks useNavigate, useParams e useLocation.

## Componentes reutilizáveis

| Componente | Responsabilidade |
|---|---|
| Header | Cabeçalho e menu de navegação |
| Footer | Rodapé da aplicação |
| Button | Botões reutilizáveis |
| DestinationCard | Apresentação dos destinos |
| FeedbackMessage | Mensagens de feedback |

## Páginas e rotas

| Rota | Página |
|---|---|
| / | Página inicial |
| /destinos | Pesquisa e listagem de destinos |
| /destinos/:id | Detalhes de um destino |
| /minhas-viagens | Gestão dos favoritos |
| * | Página de erro 404 |

## Estrutura do projeto

```text
travelplan/
├── public/
│   └── data/
│       └── destinations.json
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Como instalar e executar

### Pré-requisitos

- Node.js compatível com a versão do Vite utilizada
- npm

### 1. Instalar as dependências

Na pasta raiz do projeto, executar:

```bash
npm install
```

### 2. Iniciar a aplicação

```bash
npm run dev
```

### 3. Aceder à aplicação

Abrir no navegador o endereço apresentado pelo Vite,
normalmente:

http://localhost:5173

## Simulação de uma API

Os dados dos destinos são armazenados no ficheiro
public/data/destinations.json.

A aplicação utiliza a função fetch() para obter
esses dados de forma assíncrona, simulando uma
requisição a um servidor.

Os preços apresentados são fictícios, expressos em reais brasileiros (BRL), e destinam-se exclusivamente à demonstração da aplicação.

## Responsividade e usabilidade

A interface utiliza Flexbox, CSS Grid e Media Queries
para se adaptar a diferentes tamanhos de ecrã.

Foram implementadas mensagens de feedback, estados
de carregamento, tooltips e mensagens condicionais
para melhorar a experiência do utilizador.

## Contexto académico

Projeto desenvolvido para a disciplina de
Desenvolvimento Front-end Avançado da PUC-Rio.

Ano: 2026.
