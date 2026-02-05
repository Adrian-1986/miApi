import { useState } from 'react';
import harryPotterApi from '../api/harryPotterApi';
import { Header, Container, CharacterCard, Loading, Error } from '../components';
import { useApiData } from '../hooks/useApi';

export function HomePage() {
  const { data: characters, loading, error } = useApiData(
    () => harryPotterApi.getAllCharacters(),
    []
  );

  const [activeTab, setActiveTab] = useState<'students' | 'staff' | 'all'>('all');

  // Filtrar personajes según la pestaña activa
  let filteredCharacters =
    characters?.slice(0, 6) || []; // Mostrar solo 6 en la página principal

  if (activeTab === 'students') {
    filteredCharacters = characters?.filter((char) => char.hogwartsStudent).slice(0, 6) || [];
  } else if (activeTab === 'staff') {
    filteredCharacters = characters?.filter((char) => char.hogwartsStaff).slice(0, 6) || [];
  }

  const tabOptions = [
    { label: 'Todos', value: 'all' },
    { label: 'Estudiantes', value: 'students' },
    { label: 'Personal', value: 'staff' },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Encabezado Principal */}
      <Header
        title="Harry Potter API Explorer"
        subtitle="Explora el mundo mágico de Hogwarts"
      />

      <Container className="flex-1">
        {/* Sección destacada */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg p-8 mb-12 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">🧙‍♂️ ¡Bienvenido al mundo mágico!</h2>
          <p className="text-lg mb-4">
            Descubre información detallada sobre personajes, hechizos mágicos y todo lo relacionado con el universo de Harry Potter.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#characters"
              className="bg-white text-purple-600 px-6 py-2 rounded font-semibold hover:bg-gray-100 transition"
            >
              Ver Personajes
            </a>
            <a
              href="#spells"
              className="bg-transparent border-2 border-white text-white px-6 py-2 rounded font-semibold hover:bg-white hover:text-purple-600 transition"
            >
              Ver Hechizos
            </a>
          </div>
        </div>

        {/* Sección de personajes destacados */}
        <section id="characters" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Personajes Destacados</h2>

          {/* Pestañas */}
          <div className="flex gap-4 mb-8">
            {tabOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setActiveTab(option.value)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === option.value
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Contenido */}
          {loading && <Loading text="Cargando personajes..." />}

          {error && !loading && <Error message={error} />}

          {!loading && !error && filteredCharacters.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCharacters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          )}
        </section>

        {/* Información estadística */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">📊 Estadísticas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white p-6 rounded-lg">
              <h3 className="text-lg font-semibold">Total de Personajes</h3>
              <p className="text-4xl font-bold mt-2">{characters?.length || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-400 to-purple-600 text-white p-6 rounded-lg">
              <h3 className="text-lg font-semibold">Estudiantes</h3>
              <p className="text-4xl font-bold mt-2">
                {characters?.filter((c) => c.hogwartsStudent).length || 0}
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-400 to-pink-600 text-white p-6 rounded-lg">
              <h3 className="text-lg font-semibold">Personal de Hogwarts</h3>
              <p className="text-4xl font-bold mt-2">
                {characters?.filter((c) => c.hogwartsStaff).length || 0}
              </p>
            </div>
          </div>
        </section>

        {/* Sección de llamada a acción */}
        <section className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            ¿Quieres saber más?
          </h2>
          <p className="text-gray-600 mb-6">
            Navega a través de nuestras páginas para explorar más contenido.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="/characters"
              className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
            >
              Todos los Personajes
            </a>
            <a
              href="/spells"
              className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600 transition"
            >
              Todos los Hechizos
            </a>
          </div>
        </section>
      </Container>
    </div>
  );
}
