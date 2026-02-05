interface ErrorProps {
  message?: string;
  onRetry?: () => void;
}

/**
 * Componente de error reutilizable
 */
export function Error({ message = 'Ocurrió un error', onRetry }: ErrorProps) {
  return (
    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 my-4">
      <p className="font-bold">Error</p>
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
