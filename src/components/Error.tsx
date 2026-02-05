interface ErrorProps {
  message?: string;
  onRetry?: () => void;
}

/**
 * Componente de error reutilizable
 */
export function Error({ message = 'Ocurrió un error', onRetry }: ErrorProps) {
  return (
    <div className="bg-red-900/60 border-l-4 border-red-400 text-white p-4 my-4">
      <p className="font-bold text-white">Error</p>
      <p>{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-3 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}
