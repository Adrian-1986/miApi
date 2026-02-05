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
    characters?.filter((char) => Boolean(char.image)).slice(0, 6) || []; // Mostrar solo 6 en la página principal

  if (activeTab === 'students') {
    filteredCharacters = characters
      ?.filter((char) => char.hogwartsStudent && Boolean(char.image))
      .slice(0, 6) || [];
  } else if (activeTab === 'staff') {
    filteredCharacters = characters
      ?.filter((char) => char.hogwartsStaff && Boolean(char.image))
      .slice(0, 6) || [];
  }

  const tabOptions = [
    { label: 'Todos', value: 'all' },
    { label: 'Estudiantes', value: 'students' },
    { label: 'Personal', value: 'staff' },
  ] as const;

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      {/* Encabezado Principal */}
      <Header
        title="Harry Potter API Explorer"
        subtitle="Explora el mundo mágico de Hogwarts"
      />

      <Container className="flex-1">
        {/* Sección destacada */}
        <div className="bg-black/60 text-white rounded-lg p-8 mb-12 shadow-lg border border-yellow-500/20">
          <h2 className="text-3xl font-bold mb-4">🧙‍♂️ ¡Bienvenido al mundo mágico!</h2>
          <p className="text-lg mb-4 text-white/80">
            Descubre información detallada sobre personajes, hechizos mágicos y todo lo relacionado con el universo de Harry Potter.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#characters"
              className="bg-red-600 text-white px-6 py-2 rounded font-semibold hover:bg-red-500 transition"
            >
              Ver Personajes
            </a>
            <a
              href="#spells"
              className="bg-transparent border-2 border-red-400 text-red-200 px-6 py-2 rounded font-semibold hover:bg-red-500 hover:text-white transition"
            >
              Ver Hechizos
            </a>
          </div>
        </div>

        {/* Sección de personajes destacados */}
        <section id="characters" className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Personajes Destacados</h2>

          {/* Pestañas */}
          <div className="flex gap-4 mb-8">
            {tabOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setActiveTab(option.value)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === option.value
                    ? 'bg-yellow-600 text-red-100'
                    : 'bg-white/10 text-red-200 hover:bg-white/20'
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
        <section className="bg-black/60 rounded-lg shadow-lg p-8 mb-12 border border-yellow-500/20">
          <h2 className="text-2xl font-bold mb-6 text-white">📊 Estadísticas</h2>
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
          <h2 className="text-2xl font-bold mb-4 text-white">
            ¿Quieres saber más?
          </h2>
          <p className="text-white/80 mb-6">
            Navega a través de nuestras páginas para explorar más contenido.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="/characters"
              className="bg-yellow-600 text-red-100 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
            >
              Todos los Personajes
            </a>
            <a
              href="/spells"
              className="bg-black/70 border border-yellow-400 text-red-100 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 hover:text-red-900 transition"
            >
              Todos los Hechizos
            </a>
          </div>
        </section>
      </Container>
    </div>
  );
}
