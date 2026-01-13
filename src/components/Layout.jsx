// Composant Layout : Structure de base de l'application avec header
import { Code2 } from 'lucide-react';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="bg-dark-bg-2 border-b border-dark-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            {/* Icône */}
            <Code2 className="w-8 h-8 text-blue-500" />

            {/* Titre */}
            <h1 className="text-2xl font-bold text-slate-100">
              Gestionnaire de Snippets
            </h1>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer (optionnel) */}
      <footer className="bg-dark-bg-2 border-t border-dark-border mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-slate-400 text-sm">
          <p>Gestionnaire de Snippets - Votre bibliothèque de code personnelle</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
