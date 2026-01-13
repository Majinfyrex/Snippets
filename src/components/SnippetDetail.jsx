// Composant SnippetDetail : Vue détaillée d'un snippet avec coloration syntaxique
import { ArrowLeft, Edit, Trash2, Calendar, Tag, User } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import CopyButton from './CopyButton';
import { getLanguageColor, getLanguageLabel } from '../utils/languages';
import { canModifySnippet } from '../services/snippetsService';

function SnippetDetail({ snippet, currentUserId, isAdmin, onBack, onEdit, onDelete }) {
  // Vérifier si l'utilisateur peut modifier ce snippet
  const canModify = canModifySnippet(snippet, currentUserId, isAdmin);
  /**
   * Formater la date de manière lisible
   */
  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!snippet) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400 text-lg">Snippet non trouvé</p>
        <button
          onClick={onBack}
          className="mt-4 text-blue-500 hover:text-blue-400"
        >
          Retour à la liste
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      {/* Header avec actions */}
      <div className="flex items-center justify-between mb-6">
        {/* Bouton retour */}
        <button
          onClick={onBack}
          className="
            flex items-center gap-2 px-4 py-2 rounded-lg
            bg-dark-bg-2 hover:bg-dark-border
            text-slate-300 hover:text-white
            border border-dark-border
            transition-all duration-200
          "
        >
          <ArrowLeft className="w-5 h-5" />
          Retour
        </button>

        {/* Actions - affichées seulement si l'utilisateur a les permissions */}
        {canModify && (
          <div className="flex gap-3">
            {/* Bouton Modifier */}
            <button
              onClick={() => onEdit(snippet.id)}
              className="
                flex items-center gap-2 px-4 py-2 rounded-lg
                bg-blue-500 hover:bg-blue-600
                text-white font-medium
                transition-colors duration-200
              "
            >
              <Edit className="w-5 h-5" />
              Modifier
            </button>

            {/* Bouton Supprimer */}
            <button
              onClick={() => {
                if (window.confirm('Êtes-vous sûr de vouloir supprimer ce snippet ?')) {
                  onDelete(snippet.id);
                }
              }}
              className="
                flex items-center gap-2 px-4 py-2 rounded-lg
                bg-red-500 hover:bg-red-600
                text-white font-medium
                transition-colors duration-200
              "
            >
              <Trash2 className="w-5 h-5" />
              Supprimer
            </button>
          </div>
        )}
      </div>

      {/* Carte principale */}
      <div className="bg-dark-bg-2 rounded-xl border border-dark-border overflow-hidden">
        {/* En-tête du snippet */}
        <div className="p-6 space-y-4 border-b border-dark-border">
          {/* Badge langage */}
          <div>
            <span className={`
              ${getLanguageColor(snippet.langage)}
              text-white text-sm font-semibold px-4 py-2 rounded-full
            `}>
              {getLanguageLabel(snippet.langage)}
            </span>
          </div>

          {/* Titre */}
          <h1 className="text-3xl font-bold text-slate-100">
            {snippet.titre}
          </h1>

          {/* Auteur */}
          {snippet.createdByEmail && (
            <div className="flex items-center gap-2 text-slate-400">
              <User className="w-4 h-4" />
              <span>Créé par {snippet.createdByEmail}</span>
              {snippet.createdBy === currentUserId && (
                <span className="ml-2 text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                  Votre snippet
                </span>
              )}
            </div>
          )}

          {/* Description */}
          <p className="text-slate-300 text-lg leading-relaxed">
            {snippet.description}
          </p>

          {/* Tags */}
          {snippet.tags && snippet.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              <Tag className="w-4 h-4 text-slate-400" />
              {snippet.tags.map((tag, index) => (
                <span
                  key={index}
                  className="
                    text-sm text-slate-300
                    bg-dark-bg px-3 py-1 rounded-lg
                    border border-dark-border
                  "
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Métadonnées */}
          <div className="flex flex-wrap gap-4 text-sm text-slate-400 pt-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Créé le {formatDate(snippet.dateCreation)}</span>
            </div>
            {snippet.dateModification && snippet.dateModification !== snippet.dateCreation && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Modifié le {formatDate(snippet.dateModification)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Code avec coloration syntaxique */}
        <div className="relative">
          {/* Bouton copier en haut à droite */}
          <div className="absolute top-4 right-4 z-10">
            <CopyButton code={snippet.code} />
          </div>

          {/* Code avec syntax highlighting */}
          <SyntaxHighlighter
            language={snippet.langage}
            style={atomDark}
            showLineNumbers={true}
            wrapLines={true}
            customStyle={{
              margin: 0,
              padding: '2rem',
              paddingTop: '3.5rem', // Espace pour le bouton copier
              fontSize: '0.95rem',
              borderRadius: 0,
              background: '#0f172a' // dark-bg
            }}
            lineNumberStyle={{
              color: '#64748b', // slate-500
              minWidth: '3em',
              paddingRight: '1em',
              userSelect: 'none'
            }}
          >
            {snippet.code}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
}

export default SnippetDetail;
