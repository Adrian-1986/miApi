interface LoadingProps {
  text?: string;
}

/**
 * Componente de carga reutilizable
 */
export function Loading({ text = 'Cargando...' }: LoadingProps) {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="text-center">
        <div className="inline-block w-12 h-12 border-4 border-yellow-200/30 border-t-yellow-400 rounded-full animate-spin" />
        <p className="mt-4 text-white/80 text-lg">{text}</p>
      </div>
    </div>
  );
}
