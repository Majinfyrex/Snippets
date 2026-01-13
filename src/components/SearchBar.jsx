// Composant SearchBar : Barre de recherche en temps réel
import { Search, X } from 'lucide-react';

function SearchBar({ searchTerm, onSearchChange }) {
  /**
   * Effacer la recherche
   */
  const handleClear = () => {
    onSearchChange('');
  };

  return (
    <div className="relative">
      {/* Icône de recherche */}
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">
        <Search className="w-5 h-5" />
      </div>

      {/* Input de recherche */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Rechercher par titre, description ou tags..."
        className="
          w-full pl-10 pr-10 py-3 rounded-lg
          bg-dark-bg-2 border border-dark-border
          text-slate-100 placeholder-slate-400
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-all duration-200
        "
      />

      {/* Bouton pour effacer (visible seulement si il y a du texte) */}
      {searchTerm && (
        <button
          onClick={handleClear}
          className="
            absolute right-3 top-1/2 transform -translate-y-1/2
            text-slate-400 hover:text-slate-100
            transition-colors duration-200
          "
          title="Effacer la recherche"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
