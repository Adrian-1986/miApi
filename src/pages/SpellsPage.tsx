import { useState } from 'react';
import harryPotterApi from '../api/harryPotterApi';
import { Header, Container, SpellCard, Loading, Error } from '../components';
import { useApiData } from '../hooks/useApi';

export function SpellsPage() {
  const { data: spells, loading, error } = useApiData(
    () => harryPotterApi.getSpells(),
    []
  );

  const [searchTerm, setSearchTerm] = useState<string>('');

  // Filtrar hechizos por búsqueda
  const filteredSpells = (spells || []).filter((spell) =>
    spell.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      <Header
        title="Hechizos Mágicos"
        subtitle="Descubre los hechizos más poderosos del mundo mágico"
      />

      <Container className="flex-1">
        {/* Buscador */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Buscar hechizo por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-white/20 bg-black/40 text-white placeholder-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>

        {/* Estado de carga */}
        {loading && <Loading text="Cargando hechizos..." />}

        {/* Mostrar error */}
        {error && !loading && <Error message={error} />}

        {/* Mostrar datos */}
        {!loading && !error && filteredSpells.length > 0 && (
          <>
            <p className="text-white/80 mb-6">
              Se encontraron <span className="font-bold">{filteredSpells.length}</span> hechizos
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpells.map((spell) => (
                <SpellCard key={spell.id} spell={spell} />
              ))}
            </div>
          </>
        )}

        {/* Sin resultados */}
        {!loading && !error && filteredSpells.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/70 text-lg">No se encontraron hechizos.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
