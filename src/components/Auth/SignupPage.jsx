// Page d'inscription
import { useState } from 'react';
import { Code2, Mail, Lock, Loader, AlertCircle, CheckCircle } from 'lucide-react';

function SignupPage({ onSignUp, onSwitchToLogin }) {
  // État du formulaire
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  // État de chargement et d'erreur
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  /**
   * Gérer les changements dans les inputs
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Effacer l'erreur quand l'utilisateur tape
    if (error) setError('');
  };

  /**
   * Valider le formulaire
   */
  const validate = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      setError('Veuillez remplir tous les champs');
      return false;
    }

    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Email invalide');
      return false;
    }

    // Validation mot de passe
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }

    // Vérifier que les mots de passe correspondent
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return false;
    }

    return true;
  };

  /**
   * Soumettre le formulaire d'inscription
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Valider
    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      await onSignUp(formData.email, formData.password);
      setSuccess(true);
      // La redirection sera gérée par App.jsx
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-500 p-4 rounded-2xl">
              <Code2 className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-100 mb-2">
            Créer un compte
          </h1>
          <p className="text-slate-400">
            Rejoignez le gestionnaire de snippets
          </p>
        </div>

        {/* Formulaire d'inscription */}
        <div className="bg-dark-bg-2 rounded-xl border border-dark-border p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className="
                    w-full pl-10 pr-4 py-3 rounded-lg
                    bg-dark-bg border border-dark-border
                    text-slate-100 placeholder-slate-500
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    transition-all duration-200
                  "
                  disabled={loading}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 caractères"
                  className="
                    w-full pl-10 pr-4 py-3 rounded-lg
                    bg-dark-bg border border-dark-border
                    text-slate-100 placeholder-slate-500
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    transition-all duration-200
                  "
                  disabled={loading}
                />
              </div>
            </div>

            {/* Confirmation mot de passe */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                Confirmer le mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirmez votre mot de passe"
                  className="
                    w-full pl-10 pr-4 py-3 rounded-lg
                    bg-dark-bg border border-dark-border
                    text-slate-100 placeholder-slate-500
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    transition-all duration-200
                  "
                  disabled={loading}
                />
              </div>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="
                bg-red-500/10 border border-red-500 rounded-lg p-3
                flex items-center gap-2 text-red-400 text-sm
              ">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Message de succès */}
            {success && (
              <div className="
                bg-green-500/10 border border-green-500 rounded-lg p-3
                flex items-center gap-2 text-green-400 text-sm
              ">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>Compte créé avec succès ! Redirection...</span>
              </div>
            )}

            {/* Bouton d'inscription */}
            <button
              type="submit"
              disabled={loading || success}
              className="
                w-full flex items-center justify-center gap-2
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
                  Création du compte...
                </>
              ) : (
                'Créer mon compte'
              )}
            </button>
          </form>

          {/* Lien vers connexion */}
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              Vous avez déjà un compte ?{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                disabled={loading}
              >
                Se connecter
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
