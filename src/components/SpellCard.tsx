import type { Spell } from '../types';

interface SpellCardProps {
  spell: Spell;
}

/**
 * Componente para mostrar una tarjeta de hechizo
 */
export function SpellCard({ spell }: SpellCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-bold text-gray-800 mb-2">✨ {spell.name}</h3>
      <p className="text-gray-600 text-sm">{spell.description || 'Sin descripción'}</p>
    </div>
  );
}
