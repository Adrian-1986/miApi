import type { Spell } from '../types';

interface SpellCardProps {
  spell: Spell;
}

/**
 * Componente para mostrar una tarjeta de hechizo
 */
export function SpellCard({ spell }: SpellCardProps) {
  return (
    <div className="bg-black/60 rounded-lg shadow-md p-4 hover:shadow-lg transition border border-yellow-500/20">
      <h3 className="text-lg font-bold text-white mb-2">✨ {spell.name}</h3>
      <p className="text-white/80 text-sm">{spell.description || 'Sin descripción'}</p>
    </div>
  );
}
