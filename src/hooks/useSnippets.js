// Hook personnalisé pour gérer l'état des snippets et les opérations CRUD
import { useState, useEffect, useCallback } from 'react';
import * as snippetsService from '../services/snippetsService';

/**
 * Hook pour gérer les snippets avec recherche et filtrage
 * @param {string} userId - ID de l'utilisateur connecté
 * @param {string} userEmail - Email de l'utilisateur connecté
 * @param {boolean} isAdmin - Si l'utilisateur est admin
 * @returns {Object} État et fonctions pour manipuler les snippets
 */
function useSnippets(userId, userEmail, isAdmin) {
  // États
  const [snippets, setSnippets] = useState([]); // Tous les snippets
  const [filteredSnippets, setFilteredSnippets] = useState([]); // Snippets filtrés
  const [loading, setLoading] = useState(true); // État de chargement
  const [error, setError] = useState(null); // Erreur éventuelle
  const [searchTerm, setSearchTerm] = useState(''); // Terme de recherche
  const [selectedLanguage, setSelectedLanguage] = useState(''); // Langage sélectionné pour filtrer

  /**
   * Charger tous les snippets depuis Firestore (selon permissions)
   */
  const loadSnippets = useCallback(async () => {
    if (!userId) return; // Ne rien charger si pas connecté

    try {
      setLoading(true);
      setError(null);
      const data = await snippetsService.getAllSnippets(userId, isAdmin);
      setSnippets(data);
      setFilteredSnippets(data); // Au départ, tous les snippets sont affichés
    } catch (err) {
      setError(err.message);
      console.error('Erreur de chargement:', err);
    } finally {
      setLoading(false);
    }
  }, [userId, isAdmin]);

  /**
   * Charger les snippets au montage du composant
   */
  useEffect(() => {
    loadSnippets();
  }, [loadSnippets]);

  /**
   * Filtrer les snippets en fonction de la recherche et du langage
   */
  useEffect(() => {
    let results = [...snippets];

    // Filtrer par terme de recherche (titre, description, tags)
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(snippet =>
        snippet.titre.toLowerCase().includes(term) ||
        snippet.description.toLowerCase().includes(term) ||
        snippet.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    // Filtrer par langage
    if (selectedLanguage) {
      results = results.filter(snippet => snippet.langage === selectedLanguage);
    }

    setFilteredSnippets(results);
  }, [snippets, searchTerm, selectedLanguage]);

  /**
   * Créer un nouveau snippet
   * @param {Object} snippetData - Données du snippet
   */
  const createSnippet = async (snippetData) => {
    try {
      setError(null);
      const newSnippet = await snippetsService.createSnippet(
        snippetData,
        userId,
        userEmail
      );

      // Ajouter le nouveau snippet à l'état local
      setSnippets(prev => [newSnippet, ...prev]);

      return newSnippet;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Mettre à jour un snippet existant
   * @param {string} id - ID du snippet
   * @param {Object} snippetData - Nouvelles données
   */
  const updateSnippet = async (id, snippetData) => {
    try {
      setError(null);
      await snippetsService.updateSnippet(id, snippetData, userId, isAdmin);

      // Mettre à jour l'état local
      setSnippets(prev =>
        prev.map(snippet =>
          snippet.id === id
            ? { ...snippet, ...snippetData, dateModification: new Date() }
            : snippet
        )
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Supprimer un snippet
   * @param {string} id - ID du snippet à supprimer
   */
  const deleteSnippet = async (id) => {
    try {
      setError(null);
      await snippetsService.deleteSnippet(id, userId, isAdmin);

      // Retirer le snippet de l'état local
      setSnippets(prev => prev.filter(snippet => snippet.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Récupérer un snippet par son ID (depuis l'état local)
   * @param {string} id - ID du snippet
   * @returns {Object|undefined} Le snippet trouvé
   */
  const getSnippetById = (id) => {
    return snippets.find(snippet => snippet.id === id);
  };

  /**
   * Initialiser les données de démo
   * @param {Array} demoData - Données de démo
   */
  const initializeDemoData = async (demoData) => {
    try {
      setError(null);
      await snippetsService.initializeDemoData(demoData, userId, userEmail);
      // Recharger les snippets après l'initialisation
      await loadSnippets();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Retourner l'état et les fonctions
  return {
    // Données
    snippets: filteredSnippets, // Les snippets filtrés (ce qu'on affiche)
    allSnippets: snippets, // Tous les snippets (pour stats, etc.)
    loading,
    error,

    // Filtres
    searchTerm,
    setSearchTerm,
    selectedLanguage,
    setSelectedLanguage,

    // Fonctions CRUD
    createSnippet,
    updateSnippet,
    deleteSnippet,
    getSnippetById,
    loadSnippets, // Pour rafraîchir manuellement
    initializeDemoData
  };
}

export default useSnippets;
