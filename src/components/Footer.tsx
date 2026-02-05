

/**
 * Componente de pie de página
 */
export function Footer() {
  return (
    <footer className="bg-black/70 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-white/70">
          Datos obtenidos de{' '}
          <a
            href="https://hp-api.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-300 hover:underline"
          >
            HP-API
          </a>
        </p>
        <p className="text-white/60 text-sm mt-2">© 2026 Harry Potter API Demo</p>
      </div>
    </footer>
  );
}
