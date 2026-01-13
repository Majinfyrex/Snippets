// App.jsx : Composant principal de l'application
import { useState, useEffect } from 'react';
import { Plus, Loader, AlertCircle } from 'lucide-react';

// Composants
import Layout from './components/Layout';
import SearchBar from './components/SearchBar';
import LanguageFilter from './components/LanguageFilter';
import SnippetCard from './components/SnippetCard';
import SnippetDetail from './components/SnippetDetail';
import SnippetForm from './components/SnippetForm';

// Hook personnalisé et données
import useSnippets from './hooks/useSnippets';
import { demoSnippets } from './utils/demoData';

function App() {
  // État de navigation (quelle vue afficher)
  const [currentView, setCurrentView] = useState('list'); // 'list' | 'detail' | 'create' | 'edit'
  const [selectedSnippetId, setSelectedSnippetId] = useState(null);

  // Hook pour gérer les snippets
  const {
    snippets,
    allSnippets,
    loading,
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
  } = useSnippets();

  /**
   * Initialiser les données de démo au premier chargement
   */
  useEffect(() => {
    // Vérifier si c'est le premier lancement (pas de snippets)
    if (!loading && allSnippets.length === 0) {
      console.log('Initialisation des données de démo...');
      initializeDemoData(demoSnippets).catch(err => {
        console.error('Erreur lors de l\'initialisation:', err);
      });
    }
  }, [loading, allSnippets.length, initializeDemoData]);

  /**
   * Naviguer vers une vue
   */
  const navigateTo = (view, snippetId = null) => {
    setCurrentView(view);
    setSelectedSnippetId(snippetId);
    window.scrollTo(0, 0); // Scroll en haut de la page
  };

  /**
   * Créer un nouveau snippet
   */
  const handleCreateSnippet = async (snippetData) => {
    try {
      await createSnippet(snippetData);
      navigateTo('list'); // Retour à la liste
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
      navigateTo('detail', selectedSnippetId); // Retour au détail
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
      navigateTo('list'); // Retour à la liste
      alert('Snippet supprimé avec succès !');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression');
    }
  };

  /**
   * Obtenir le snippet sélectionné
   */
  const selectedSnippet = selectedSnippetId ? getSnippetById(selectedSnippetId) : null;

  return (
    <Layout>
      {/* Vue Liste */}
      {currentView === 'list' && (
        <div className="space-y-8">
          {/* Barre d'actions */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-100">Mes Snippets</h2>
              <p className="text-slate-400 mt-1">
                {snippets.length} snippet{snippets.length > 1 ? 's' : ''} trouvé{snippets.length > 1 ? 's' : ''}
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
          {loading && (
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
          {!loading && !error && (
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
    </Layout>
  );
}

export default App;
