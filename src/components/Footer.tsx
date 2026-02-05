

/**
 * Componente de pie de página
 */
export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gray-400">
          Datos obtenidos de{' '}
          <a
            href="https://hp-api.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            HP-API
          </a>
        </p>
        <p className="text-gray-500 text-sm mt-2">© 2026 Harry Potter API Demo</p>
      </div>
    </footer>
  );
}
