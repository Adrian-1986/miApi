import { useState } from 'react';
import harryPotterApi from '../api/harryPotterApi';
import {
  Header,
  Container,
  CharacterCard,
  Loading,
  Error,
  FilterButtons,
} from '../components';
import { useApiData } from '../hooks/useApi';

export function CharactersPage() {
  const { data: allCharacters, loading, error } = useApiData(
    () => harryPotterApi.getAllCharacters(),
    []
  );

  const [selectedHouse, setSelectedHouse] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const houseOptions = [
    { label: 'Todos', value: 'all' },
    { label: 'Gryffindor', value: 'gryffindor' },
    { label: 'Hufflepuff', value: 'hufflepuff' },
    { label: 'Ravenclaw', value: 'ravenclaw' },
    { label: 'Slytherin', value: 'slytherin' },
  ];

  // Filtrar personajes por casa y búsqueda
  const filteredCharacters = (allCharacters || []).filter((character) => {
    const matchesHouse =
      selectedHouse === 'all' || character.house?.toLowerCase() === selectedHouse;
    const matchesSearch = character.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesHouse && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        title="Personajes de Harry Potter"
        subtitle="Explora todos los personajes del universo de Hogwarts"
      />

      <Container className="flex-1">
        {/* Buscador */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Buscar personaje por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filtros por casa */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Filtrar por Casa</h3>
          <FilterButtons
            options={houseOptions}
            selected={selectedHouse}
            onSelect={setSelectedHouse}
          />
        </div>

        {/* Estado de carga */}
        {loading && <Loading text="Cargando personajes..." />}

        {/* Mostrar error */}
        {error && !loading && <Error message={error} />}

        {/* Mostrar datos */}
        {!loading && !error && filteredCharacters.length > 0 && (
          <>
            <p className="text-gray-600 mb-6">
              Se encontraron <span className="font-bold">{filteredCharacters.length}</span> personajes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCharacters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          </>
        )}

        {/* Sin resultados */}
        {!loading && !error && filteredCharacters.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No se encontraron personajes.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
