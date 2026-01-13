// App.jsx : Composant principal avec authentification
import { useState, useEffect } from 'react';
import { Plus, Loader, AlertCircle } from 'lucide-react';

// Hooks
import useAuth from './hooks/useAuth';
import useSnippets from './hooks/useSnippets';

// Composants Auth
import LoginPage from './components/Auth/LoginPage';
import SignupPage from './components/Auth/SignupPage';

// Composants principaux
import Layout from './components/Layout';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import LanguageFilter from './components/LanguageFilter';
import SnippetCard from './components/SnippetCard';
import SnippetDetail from './components/SnippetDetail';
import SnippetForm from './components/SnippetForm';

// Données de démo
import { demoSnippets } from './utils/demoData';

function App() {
  // Authentification
  const { user, isAdmin, loading: authLoading, signIn, signUp, signOut } = useAuth();

  // État d'authentification (quelle page auth afficher)
  const [authView, setAuthView] = useState('login'); // 'login' | 'signup'

  // État de navigation de l'application
  const [currentView, setCurrentView] = useState('list'); // 'list' | 'detail' | 'create' | 'edit'
  const [viewMode, setViewMode] = useState('my-snippets'); // 'my-snippets' | 'all-snippets' (admin seulement)
  const [selectedSnippetId, setSelectedSnippetId] = useState(null);

  // Hook pour gérer les snippets (uniquement si connecté)
  const {
    snippets,
    allSnippets,
    loading: snippetsLoading,
    error,
    searchTerm,
    setSearchTerm,
    selectedLanguage,
    setSelectedLanguage,
    createSnippet,
    updateSnippet,
    deleteSnippet,
    getSnippetById,
    initializeDemoData
  } = useSnippets(user?.uid, user?.email, isAdmin);

  /**
   * Initialiser les données de démo au premier chargement (si connecté)
   */
  useEffect(() => {
    // Vérifier si l'utilisateur est connecté et que les snippets sont chargés
    if (user && !snippetsLoading && allSnippets.length === 0) {
      console.log('Initialisation des données de démo...');
      initializeDemoData(demoSnippets).catch(err => {
        console.error('Erreur lors de l\'initialisation:', err);
      });
    }
  }, [user, snippetsLoading, allSnippets.length, initializeDemoData]);

  /**
   * Naviguer vers une vue
   */
  const navigateTo = (view, snippetId = null) => {
    setCurrentView(view);
    setSelectedSnippetId(snippetId);
    window.scrollTo(0, 0);
  };

  /**
   * Changer le mode de vue (mes snippets / tous les snippets)
   */
  const handleNavigate = (mode) => {
    setViewMode(mode);
    // Réinitialiser la recherche et les filtres
    setSearchTerm('');
    setSelectedLanguage('');
  };

  /**
   * Créer un nouveau snippet
   */
  const handleCreateSnippet = async (snippetData) => {
    try {
      await createSnippet(snippetData);
      navigateTo('list');
      alert('Snippet créé avec succès !');
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  };

  /**
   * Mettre à jour un snippet
   */
  const handleUpdateSnippet = async (snippetData) => {
    try {
      await updateSnippet(selectedSnippetId, snippetData);
      navigateTo('detail', selectedSnippetId);
      alert('Snippet mis à jour avec succès !');
    } catch (error) {
      console.error('Erreur:', error);
      throw error;
    }
  };

  /**
   * Supprimer un snippet
   */
  const handleDeleteSnippet = async (snippetId) => {
    try {
      await deleteSnippet(snippetId);
      navigateTo('list');
      alert('Snippet supprimé avec succès !');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression : ' + error.message);
    }
  };

  /**
   * Connexion
   */
  const handleSignIn = async (email, password) => {
    await signIn(email, password);
  };

  /**
   * Inscription
   */
  const handleSignUp = async (email, password) => {
    await signUp(email, password);
  };

  /**
   * Déconnexion
   */
  const handleSignOut = async () => {
    try {
      await signOut();
      // Réinitialiser les vues
      setCurrentView('list');
      setViewMode('my-snippets');
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
    }
  };

  // Obtenir le snippet sélectionné
  const selectedSnippet = selectedSnippetId ? getSnippetById(selectedSnippetId) : null;

  // Affichage pendant le chargement de l'auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Chargement...</p>
        </div>
      </div>
    );
  }

  // Si non connecté : afficher les pages d'authentification
  if (!user) {
    if (authView === 'signup') {
      return (
        <SignupPage
          onSignUp={handleSignUp}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }

    return (
      <LoginPage
        onSignIn={handleSignIn}
        onSwitchToSignup={() => setAuthView('signup')}
      />
    );
  }

  // Si connecté : afficher l'application
  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Navbar avec navigation admin/user */}
      <Navbar
        user={user}
        isAdmin={isAdmin}
        onSignOut={handleSignOut}
        currentView={viewMode}
        onNavigate={handleNavigate}
      />

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        {/* Vue Liste */}
        {currentView === 'list' && (
          <div className="space-y-8">
            {/* Barre d'actions */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-slate-100">
                  {viewMode === 'all-snippets' ? 'Tous les snippets' : 'Mes snippets'}
                </h2>
                <p className="text-slate-400 mt-1">
                  {snippets.length} snippet{snippets.length > 1 ? 's' : ''} trouvé{snippets.length > 1 ? 's' : ''}
                  {isAdmin && viewMode === 'all-snippets' && (
                    <span className="ml-2 text-purple-400">(Vue administrateur)</span>
                  )}
                </p>
              </div>

              {/* Bouton Nouveau Snippet */}
              <button
                onClick={() => navigateTo('create')}
                className="
                  flex items-center gap-2 px-6 py-3 rounded-lg
                  bg-blue-500 hover:bg-blue-600
                  text-white font-medium
                  transition-colors duration-200
                  shadow-lg hover:shadow-xl
                "
              >
                <Plus className="w-5 h-5" />
                Nouveau Snippet
              </button>
            </div>

            {/* Recherche */}
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            {/* Filtre par langage */}
            <LanguageFilter
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
              snippets={allSnippets}
            />

            {/* État de chargement */}
            {snippetsLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader className="w-8 h-8 text-blue-500 animate-spin" />
                <span className="ml-3 text-slate-400">Chargement des snippets...</span>
              </div>
            )}

            {/* Erreur */}
            {error && (
              <div className="
                bg-red-500/10 border border-red-500 rounded-lg p-4
                flex items-center gap-3 text-red-400
              ">
                <AlertCircle className="w-5 h-5" />
                <span>Erreur : {error}</span>
              </div>
            )}

            {/* Liste des snippets */}
            {!snippetsLoading && !error && (
              <>
                {snippets.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-slate-400 text-lg">
                      {searchTerm || selectedLanguage
                        ? 'Aucun snippet ne correspond à votre recherche'
                        : 'Aucun snippet pour le moment. Créez-en un !'}
                    </p>
                  </div>
                ) : (
                  <div className="
                    grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
                    gap-6
                  ">
                    {snippets.map((snippet) => (
                      <SnippetCard
                        key={snippet.id}
                        snippet={snippet}
                        currentUserId={user.uid}
                        isAdmin={isAdmin}
                        onView={(id) => navigateTo('detail', id)}
                        onEdit={(id) => navigateTo('edit', id)}
                        onDelete={handleDeleteSnippet}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Vue Détail */}
        {currentView === 'detail' && (
          <SnippetDetail
            snippet={selectedSnippet}
            currentUserId={user.uid}
            isAdmin={isAdmin}
            onBack={() => navigateTo('list')}
            onEdit={(id) => navigateTo('edit', id)}
            onDelete={handleDeleteSnippet}
          />
        )}

        {/* Vue Création */}
        {currentView === 'create' && (
          <SnippetForm
            onSubmit={handleCreateSnippet}
            onCancel={() => navigateTo('list')}
            isEditing={false}
          />
        )}

        {/* Vue Édition */}
        {currentView === 'edit' && (
          <SnippetForm
            snippet={selectedSnippet}
            onSubmit={handleUpdateSnippet}
            onCancel={() => navigateTo('detail', selectedSnippetId)}
            isEditing={true}
          />
        )}
      </main>
    </div>
  );
}

export default App;
