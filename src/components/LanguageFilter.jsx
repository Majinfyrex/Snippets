// Composant LanguageFilter : Filtre par langage de programmation
import { languages } from '../utils/languages';

function LanguageFilter({ selectedLanguage, onLanguageChange, snippets }) {
  /**
   * Compter le nombre de snippets par langage
   */
  const getSnippetCount = (languageValue) => {
    if (!languageValue) {
      return snippets.length; // Total pour "Tous"
    }
    return snippets.filter(s => s.langage === languageValue).length;
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
        Filtrer par langage
      </h3>

      {/* Liste des langages */}
      <div className="flex flex-wrap gap-2">
        {/* Bouton "Tous" */}
        <button
          onClick={() => onLanguageChange('')}
          className={`
            px-4 py-2 rounded-lg text-sm font-medium
            transition-all duration-200
            ${selectedLanguage === ''
              ? 'bg-blue-500 text-white shadow-lg scale-105'
              : 'bg-dark-bg-2 text-slate-300 hover:bg-dark-border'
            }
          `}
        >
          Tous ({getSnippetCount('')})
        </button>

        {/* Boutons pour chaque langage */}
        {languages.map((language) => {
          const count = getSnippetCount(language.value);

          // Ne pas afficher les langages sans snippets
          if (count === 0) return null;

          return (
            <button
              key={language.value}
              onClick={() => onLanguageChange(language.value)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200
                ${selectedLanguage === language.value
                  ? `${language.color} text-white shadow-lg scale-105`
                  : 'bg-dark-bg-2 text-slate-300 hover:bg-dark-border'
                }
              `}
            >
              {language.label} ({count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default LanguageFilter;
