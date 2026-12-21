

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import Destinations from './pages/Destinations.jsx';
import DestinationDetails from './pages/DestinationDetails.jsx';
import MyTrips from './pages/MyTrips.jsx';
import NotFound from './pages/NotFound.jsx';

import { FavoritesProvider } from './context/FavoritesContext.jsx';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <div className="app">
          <Header />

          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/destinos"
              element={<Destinations />}
            />

            <Route
              path="/destinos/:id"
              element={<DestinationDetails />}
            />

            <Route
              path="/minhas-viagens"
              element={<MyTrips />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </div>
      </FavoritesProvider>
    </BrowserRouter>
  );
}

export default App;
