// Composant SnippetCard : Carte d'aperçu d'un snippet
import { Eye, Edit, Trash2, Tag, User } from 'lucide-react';
import { getLanguageColor, getLanguageLabel } from '../utils/languages';
import { canModifySnippet } from '../services/snippetsService';

function SnippetCard({ snippet, currentUserId, isAdmin, onView, onEdit, onDelete }) {
  // Vérifier si l'utilisateur peut modifier ce snippet
  const canModify = canModifySnippet(snippet, currentUserId, isAdmin);
  /**
   * Tronquer le texte si trop long
   */
  const truncate = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  /**
   * Obtenir les premières lignes du code pour l'aperçu
   */
  const getCodePreview = () => {
    const lines = snippet.code.split('\n').slice(0, 4); // 4 premières lignes
    return lines.join('\n');
  };

  /**
   * Formater la date
   */
  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="
      bg-dark-bg-2 rounded-xl border border-dark-border
      hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10
      transition-all duration-200
      overflow-hidden group
      animate-fadeIn
    ">
      {/* Header de la carte */}
      <div className="p-5 space-y-3">
        {/* Badge du langage */}
        <div className="flex items-center justify-between">
          <span className={`
            ${getLanguageColor(snippet.langage)}
            text-white text-xs font-semibold px-3 py-1 rounded-full
          `}>
            {getLanguageLabel(snippet.langage)}
          </span>

          {/* Date */}
          <span className="text-xs text-slate-400">
            {formatDate(snippet.dateCreation)}
          </span>
        </div>

        {/* Titre */}
        <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
          {snippet.titre}
        </h3>

        {/* Auteur */}
        {snippet.createdByEmail && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <User className="w-3 h-3" />
            <span>Par {snippet.createdByEmail}</span>
          </div>
        )}

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed">
          {truncate(snippet.description, 120)}
        </p>

        {/* Tags */}
        {snippet.tags && snippet.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center">
            <Tag className="w-4 h-4 text-slate-500" />
            {snippet.tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs text-slate-400 bg-dark-bg px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Aperçu du code */}
      <div className="bg-dark-bg px-5 py-3 border-t border-dark-border">
        <pre className="text-xs text-slate-300 overflow-hidden font-mono">
          <code>{truncate(getCodePreview(), 150)}</code>
        </pre>
      </div>

      {/* Actions */}
      <div className="p-4 bg-dark-bg border-t border-dark-border flex gap-2">
        {/* Bouton Voir */}
        <button
          onClick={() => onView(snippet.id)}
          className="
            flex-1 flex items-center justify-center gap-2
            px-4 py-2 rounded-lg
            bg-blue-500 hover:bg-blue-600
            text-white font-medium text-sm
            transition-colors duration-200
          "
        >
          <Eye className="w-4 h-4" />
          Voir
        </button>

        {/* Bouton Modifier - affiché seulement si l'utilisateur a les permissions */}
        {canModify && (
          <button
            onClick={() => onEdit(snippet.id)}
            className="
              flex items-center justify-center gap-2
              px-4 py-2 rounded-lg
              bg-dark-bg-2 hover:bg-dark-border
              text-slate-300 hover:text-white
              border border-dark-border
              font-medium text-sm
              transition-all duration-200
            "
            title="Modifier"
          >
            <Edit className="w-4 h-4" />
          </button>
        )}

        {/* Bouton Supprimer - affiché seulement si l'utilisateur a les permissions */}
        {canModify && (
          <button
            onClick={() => onDelete(snippet.id)}
            className="
              flex items-center justify-center gap-2
              px-4 py-2 rounded-lg
              bg-dark-bg-2 hover:bg-red-500
              text-slate-300 hover:text-white
              border border-dark-border hover:border-red-500
              font-medium text-sm
              transition-all duration-200
            "
            title="Supprimer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default SnippetCard;
