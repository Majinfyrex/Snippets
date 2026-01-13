// Navbar avec navigation et badge admin
import { Code2, LogOut, Crown } from 'lucide-react';

function Navbar({ user, isAdmin, onSignOut, currentView, onNavigate }) {
  return (
    <header className="bg-dark-bg-2 border-b border-dark-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo + Titre */}
          <div className="flex items-center gap-3">
            <Code2 className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold text-slate-100">
              Gestionnaire de Snippets
            </h1>
          </div>

          {/* Navigation centrale */}
          <nav className="hidden md:flex items-center gap-2">
            {/* Mes snippets - toujours visible */}
            <button
              onClick={() => onNavigate('my-snippets')}
              className={`
                px-4 py-2 rounded-lg font-medium transition-all duration-200
                ${currentView === 'my-snippets'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-300 hover:bg-dark-border'
                }
              `}
            >
              Mes snippets
            </button>

            {/* Tous les snippets - visible uniquement si admin */}
            {isAdmin && (
              <button
                onClick={() => onNavigate('all-snippets')}
                className={`
                  px-4 py-2 rounded-lg font-medium transition-all duration-200
                  ${currentView === 'all-snippets'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-300 hover:bg-dark-border'
                  }
                `}
              >
                Tous les snippets
              </button>
            )}
          </nav>

          {/* Utilisateur + Déconnexion */}
          <div className="flex items-center gap-3">
            {/* Badge ADMIN */}
            {isAdmin && (
              <div className="
                flex items-center gap-2 px-3 py-1 rounded-full
                bg-gradient-to-r from-purple-500 to-pink-500
                text-white text-sm font-bold
              ">
                <Crown className="w-4 h-4" />
                ADMIN
              </div>
            )}

            {/* Email utilisateur */}
            <div className="hidden sm:block text-slate-300 text-sm">
              {user?.email}
            </div>

            {/* Bouton déconnexion */}
            <button
              onClick={onSignOut}
              className="
                flex items-center gap-2 px-4 py-2 rounded-lg
                bg-dark-bg hover:bg-dark-border
                text-slate-300 hover:text-white
                border border-dark-border
                transition-all duration-200
              "
              title="Déconnexion"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline">Déconnexion</span>
            </button>
          </div>
        </div>

        {/* Navigation mobile */}
        <nav className="md:hidden flex items-center gap-2 mt-4">
          <button
            onClick={() => onNavigate('my-snippets')}
            className={`
              flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200
              ${currentView === 'my-snippets'
                ? 'bg-blue-500 text-white'
                : 'text-slate-300 bg-dark-bg hover:bg-dark-border'
              }
            `}
          >
            Mes snippets
          </button>

          {isAdmin && (
            <button
              onClick={() => onNavigate('all-snippets')}
              className={`
                flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200
                ${currentView === 'all-snippets'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-300 bg-dark-bg hover:bg-dark-border'
                }
              `}
            >
              Tous
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
