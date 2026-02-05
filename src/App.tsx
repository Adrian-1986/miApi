import { useState, useEffect } from 'react'; 
import './App.css';
import { HomePage, CharactersPage, SpellsPage } from './pages';
import { Footer } from './components';

type PageType = 'home' | 'characters' | 'spells';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  // Sincronizar URL con página actual
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setCurrentPage(hash as PageType);
    };

    window.addEventListener('hashchange', handlePopState);
    handlePopState();

    return () => window.removeEventListener('hashchange', handlePopState);
  }, []);

  const navigateTo = (page: PageType) => {
    window.location.hash = page === 'home' ? '/' : page;
    setCurrentPage(page);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navegación */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1
            className="text-2xl font-bold text-blue-600 cursor-pointer hover:text-blue-700 transition"
            onClick={() => navigateTo('home')}
          >
            🪄 HP API
          </h1>
          <div className="flex gap-4">
            <button
              onClick={() => navigateTo('home')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                currentPage === 'home'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => navigateTo('characters')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                currentPage === 'characters'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Personajes
            </button>
            <button
              onClick={() => navigateTo('spells')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                currentPage === 'spells'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Hechizos
            </button>
          </div>
        </div>
      </nav>

      {/* Contenido de la página */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'characters' && <CharactersPage />}
        {currentPage === 'spells' && <SpellsPage />}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
