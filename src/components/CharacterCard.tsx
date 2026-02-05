import type { Character } from '../types';

interface CharacterCardProps {
  character: Character;
}

/**
 * Componente para mostrar una tarjeta de personaje
 */
export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className="bg-black/60 rounded-lg shadow-md overflow-hidden border border-yellow-500/20 hover:shadow-xl transition">
      {/* Imagen del personaje */}
      <div className="flex justify-center pt-4">
        <div className="character-image-box rounded-md overflow-hidden">
          {character.image ? (
            <img
              src={character.image}
              alt={character.name}
              className="character-image"
            />
          ) : (
            <div className="character-image bg-white/10 flex items-center justify-center text-white/70">
              Sin imagen
            </div>
          )}
        </div>
      </div>

      {/* Información del personaje */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-white mb-2">{character.name}</h2>

        {/* Grid de información */}
        <div className="space-y-1 text-sm text-white/80">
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
            <span className="bg-yellow-500/20 text-white text-xs px-2 py-1 rounded">
              Estudiante
            </span>
          )}
          {character.hogwartsStaff && (
            <span className="bg-yellow-500/20 text-white text-xs px-2 py-1 rounded">
              Personal
            </span>
          )}
          {character.wizard && (
            <span className="bg-yellow-500/20 text-white text-xs px-2 py-1 rounded">
              Mago
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

