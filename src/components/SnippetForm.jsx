// Composant SnippetForm : Formulaire pour créer ou modifier un snippet
import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Loader } from 'lucide-react';
import { languages } from '../utils/languages';

function SnippetForm({ snippet, onSubmit, onCancel, isEditing = false }) {
  // État du formulaire
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    code: '',
    langage: 'javascript',
    tags: []
  });

  const [tagsInput, setTagsInput] = useState(''); // Input pour les tags (texte)
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  /**
   * Charger les données du snippet en mode édition
   */
  useEffect(() => {
    if (snippet && isEditing) {
      setFormData({
        titre: snippet.titre || '',
        description: snippet.description || '',
        code: snippet.code || '',
        langage: snippet.langage || 'javascript',
        tags: snippet.tags || []
      });
      setTagsInput(snippet.tags ? snippet.tags.join(', ') : '');
    }
  }, [snippet, isEditing]);

  /**
   * Gérer les changements dans les inputs
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Effacer l'erreur pour ce champ
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Gérer les changements dans l'input des tags
   */
  const handleTagsChange = (e) => {
    setTagsInput(e.target.value);
  };

  /**
   * Valider le formulaire
   */
  const validate = () => {
    const newErrors = {};

    if (!formData.titre.trim()) {
      newErrors.titre = 'Le titre est requis';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Le code est requis';
    }

    if (!formData.langage) {
      newErrors.langage = 'Le langage est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Soumettre le formulaire
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Valider
    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      // Convertir les tags (texte séparé par virgules) en tableau
      const tags = tagsInput
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      // Préparer les données
      const snippetData = {
        ...formData,
        tags
      };

      // Soumettre
      await onSubmit(snippetData);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-100">
          {isEditing ? 'Modifier le snippet' : 'Nouveau snippet'}
        </h2>

        <button
          onClick={onCancel}
          className="
            flex items-center gap-2 px-4 py-2 rounded-lg
            bg-dark-bg-2 hover:bg-dark-border
            text-slate-300 hover:text-white
            border border-dark-border
            transition-all duration-200
          "
        >
          <ArrowLeft className="w-5 h-5" />
          Annuler
        </button>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Carte du formulaire */}
        <div className="bg-dark-bg-2 rounded-xl border border-dark-border p-6 space-y-6">
          {/* Titre */}
          <div>
            <label htmlFor="titre" className="block text-sm font-medium text-slate-300 mb-2">
              Titre <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="titre"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              placeholder="Ex: Hook useState - Compteur simple"
              className={`
                w-full px-4 py-3 rounded-lg
                bg-dark-bg border ${errors.titre ? 'border-red-500' : 'border-dark-border'}
                text-slate-100 placeholder-slate-500
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200
              `}
            />
            {errors.titre && (
              <p className="mt-1 text-sm text-red-500">{errors.titre}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Décrivez à quoi sert ce snippet et comment l'utiliser..."
              className={`
                w-full px-4 py-3 rounded-lg
                bg-dark-bg border ${errors.description ? 'border-red-500' : 'border-dark-border'}
                text-slate-100 placeholder-slate-500
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                resize-none
                transition-all duration-200
              `}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-500">{errors.description}</p>
            )}
          </div>

          {/* Langage */}
          <div>
            <label htmlFor="langage" className="block text-sm font-medium text-slate-300 mb-2">
              Langage <span className="text-red-500">*</span>
            </label>
            <select
              id="langage"
              name="langage"
              value={formData.langage}
              onChange={handleChange}
              className={`
                w-full px-4 py-3 rounded-lg
                bg-dark-bg border ${errors.langage ? 'border-red-500' : 'border-dark-border'}
                text-slate-100
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200
                cursor-pointer
              `}
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
            {errors.langage && (
              <p className="mt-1 text-sm text-red-500">{errors.langage}</p>
            )}
          </div>

          {/* Code */}
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-slate-300 mb-2">
              Code <span className="text-red-500">*</span>
            </label>
            <textarea
              id="code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              rows="15"
              placeholder="Collez votre code ici..."
              className={`
                w-full px-4 py-3 rounded-lg
                bg-dark-bg border ${errors.code ? 'border-red-500' : 'border-dark-border'}
                text-slate-100 placeholder-slate-500
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                font-mono text-sm
                resize-y
                transition-all duration-200
              `}
              spellCheck="false"
            />
            {errors.code && (
              <p className="mt-1 text-sm text-red-500">{errors.code}</p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-slate-300 mb-2">
              Tags (séparés par des virgules)
            </label>
            <input
              type="text"
              id="tags"
              value={tagsInput}
              onChange={handleTagsChange}
              placeholder="Ex: react, hooks, useState, débutant"
              className="
                w-full px-4 py-3 rounded-lg
                bg-dark-bg border border-dark-border
                text-slate-100 placeholder-slate-500
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200
              "
            />
            <p className="mt-1 text-xs text-slate-400">
              Les tags aident à retrouver facilement vos snippets
            </p>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="
              flex-1 flex items-center justify-center gap-2
              px-6 py-3 rounded-lg
              bg-blue-500 hover:bg-blue-600
              disabled:bg-blue-400 disabled:cursor-not-allowed
              text-white font-medium text-lg
              transition-colors duration-200
            "
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                {isEditing ? 'Mettre à jour' : 'Créer le snippet'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="
              px-6 py-3 rounded-lg
              bg-dark-bg-2 hover:bg-dark-border
              disabled:opacity-50 disabled:cursor-not-allowed
              text-slate-300 hover:text-white
              border border-dark-border
              font-medium text-lg
              transition-all duration-200
            "
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

export default SnippetForm;
