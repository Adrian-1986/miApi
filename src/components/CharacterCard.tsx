import type { Character } from '../types';

interface CharacterCardProps {
  character: Character;
}

/**
 * Componente para mostrar una tarjeta de personaje
 */
export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition hover:scale-105 transform">
      {/* Imagen del personaje */}
      {character.image ? (
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-300 flex items-center justify-center text-gray-500">
          Sin imagen
        </div>
      )}

      {/* Información del personaje */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-2">{character.name}</h2>

        {/* Grid de información */}
        <div className="space-y-1 text-sm text-gray-600">
          {character.species && (
            <p>
              <span className="font-semibold">Especie:</span> {character.species}
            </p>
          )}
          {character.house && (
            <p>
              <span className="font-semibold">Casa:</span>{' '}
              <span className="capitalize">{character.house}</span>
            </p>
          )}
          {character.gender && (
            <p>
              <span className="font-semibold">Género:</span>{' '}
              {character.gender === 'male' ? 'Masculino' : 'Femenino'}
            </p>
          )}
          {character.actor && (
            <p>
              <span className="font-semibold">Actor:</span> {character.actor}
            </p>
          )}
          {character.patronus && (
            <p>
              <span className="font-semibold">Patronus:</span> {character.patronus}
            </p>
          )}
          {character.alive !== undefined && (
            <p>
              <span className="font-semibold">Vivo:</span>{' '}
              {character.alive ? '✓ Sí' : '✗ No'}
            </p>
          )}
        </div>

        {/* Tags de rol */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {character.hogwartsStudent && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              Estudiante
            </span>
          )}
          {character.hogwartsStaff && (
            <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
              Personal
            </span>
          )}
          {character.wizard && (
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
              Mago
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
