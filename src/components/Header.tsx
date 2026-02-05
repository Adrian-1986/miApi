

interface HeaderProps {
  title: string;
  subtitle?: string;
}

/**
 * Componente de encabezado reutilizable
 */
export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white py-6 mb-8 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">⚡ {title}</h1>
        {subtitle && <p className="text-yellow-100 text-lg">{subtitle}</p>}
      </div>
    </header>
  );
}
