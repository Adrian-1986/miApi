

interface FilterButtonsProps {
  options: Array<{ label: string; value: string }>;
  selected: string;
  onSelect: (value: string) => void;
  className?: string;
}

/**
 * Componente para botones de filtro reutilizable
 */
export function FilterButtons({ options, selected, onSelect, className = '' }: FilterButtonsProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onSelect(option.value)}
          className={`px-4 py-2 rounded-full font-semibold transition ${
            selected === option.value
              ? 'bg-yellow-600 text-red-100 shadow-lg'
              : 'bg-white/10 text-red-200 hover:bg-white/20'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
