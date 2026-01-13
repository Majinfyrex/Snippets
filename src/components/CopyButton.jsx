// Composant CopyButton : Bouton pour copier du code avec feedback visuel
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

function CopyButton({ code, className = '' }) {
  const [copied, setCopied] = useState(false);

  /**
   * Copier le code dans le presse-papier
   */
  const handleCopy = async () => {
    try {
      // Utiliser l'API Clipboard pour copier le texte
      await navigator.clipboard.writeText(code);

      // Afficher le feedback "Copié !"
      setCopied(true);

      // Revenir à l'état initial après 2 secondes
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Erreur lors de la copie:', error);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg
        transition-all duration-200
        ${copied
          ? 'bg-green-500 text-white'
          : 'bg-blue-500 hover:bg-blue-600 text-white'
        }
        ${className}
      `}
      title={copied ? 'Copié !' : 'Copier le code'}
    >
      {/* Icône qui change selon l'état */}
      {copied ? (
        <Check className="w-5 h-5" />
      ) : (
        <Copy className="w-5 h-5" />
      )}

      {/* Texte qui change selon l'état */}
      <span className="font-medium">
        {copied ? 'Copié !' : 'Copier'}
      </span>
    </button>
  );
}

export default CopyButton;
