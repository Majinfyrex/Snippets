// Service pour gérer les opérations CRUD sur les snippets dans Firestore
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Nom de la collection dans Firestore
const COLLECTION_NAME = 'snippets';

/**
 * Récupérer tous les snippets
 * @returns {Promise<Array>} Tableau de tous les snippets
 */
export const getAllSnippets = async () => {
  try {
    // Créer une requête pour récupérer les snippets triés par date de création
    const snippetsQuery = query(
      collection(db, COLLECTION_NAME),
      orderBy('dateCreation', 'desc') // Les plus récents en premier
    );

    const querySnapshot = await getDocs(snippetsQuery);

    // Transformer les documents Firestore en objets JavaScript
    const snippets = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      // Convertir les Timestamps en objets Date pour faciliter l'affichage
      dateCreation: doc.data().dateCreation?.toDate(),
      dateModification: doc.data().dateModification?.toDate()
    }));

    return snippets;
  } catch (error) {
    console.error('Erreur lors de la récupération des snippets:', error);
    throw error;
  }
};

/**
 * Récupérer un snippet par son ID
 * @param {string} id - ID du snippet
 * @returns {Promise<Object>} Le snippet trouvé
 */
export const getSnippetById = async (id) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        dateCreation: docSnap.data().dateCreation?.toDate(),
        dateModification: docSnap.data().dateModification?.toDate()
      };
    } else {
      throw new Error('Snippet non trouvé');
    }
  } catch (error) {
    console.error('Erreur lors de la récupération du snippet:', error);
    throw error;
  }
};

/**
 * Créer un nouveau snippet
 * @param {Object} snippetData - Données du snippet
 * @param {string} snippetData.titre - Titre du snippet
 * @param {string} snippetData.description - Description
 * @param {string} snippetData.code - Code source
 * @param {string} snippetData.langage - Langage de programmation
 * @param {Array<string>} snippetData.tags - Tags
 * @returns {Promise<Object>} Le snippet créé avec son ID
 */
export const createSnippet = async (snippetData) => {
  try {
    // Valider les données requises
    if (!snippetData.titre || !snippetData.code || !snippetData.langage) {
      throw new Error('Les champs titre, code et langage sont requis');
    }

    // Préparer les données avec les timestamps
    const newSnippet = {
      titre: snippetData.titre,
      description: snippetData.description || '',
      code: snippetData.code,
      langage: snippetData.langage,
      tags: snippetData.tags || [],
      dateCreation: Timestamp.now(),
      dateModification: Timestamp.now()
    };

    // Ajouter le document à Firestore
    const docRef = await addDoc(collection(db, COLLECTION_NAME), newSnippet);

    return {
      id: docRef.id,
      ...newSnippet,
      dateCreation: newSnippet.dateCreation.toDate(),
      dateModification: newSnippet.dateModification.toDate()
    };
  } catch (error) {
    console.error('Erreur lors de la création du snippet:', error);
    throw error;
  }
};

/**
 * Mettre à jour un snippet existant
 * @param {string} id - ID du snippet à modifier
 * @param {Object} snippetData - Nouvelles données du snippet
 * @returns {Promise<void>}
 */
export const updateSnippet = async (id, snippetData) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);

    // Préparer les données à mettre à jour
    const updatedData = {
      ...snippetData,
      dateModification: Timestamp.now() // Mettre à jour la date de modification
    };

    await updateDoc(docRef, updatedData);
  } catch (error) {
    console.error('Erreur lors de la mise à jour du snippet:', error);
    throw error;
  }
};

/**
 * Supprimer un snippet
 * @param {string} id - ID du snippet à supprimer
 * @returns {Promise<void>}
 */
export const deleteSnippet = async (id) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Erreur lors de la suppression du snippet:', error);
    throw error;
  }
};

/**
 * Initialiser la base de données avec les données de démo
 * Utile pour le premier lancement de l'application
 * @param {Array} demoSnippets - Tableau de snippets de démo
 * @returns {Promise<void>}
 */
export const initializeDemoData = async (demoSnippets) => {
  try {
    // Vérifier si des snippets existent déjà
    const existingSnippets = await getAllSnippets();

    // Si des snippets existent déjà, ne pas ajouter les données de démo
    if (existingSnippets.length > 0) {
      console.log('Des snippets existent déjà, pas de données de démo ajoutées');
      return;
    }

    // Ajouter tous les snippets de démo
    console.log('Ajout des données de démo...');
    const promises = demoSnippets.map(snippet => createSnippet(snippet));
    await Promise.all(promises);
    console.log('Données de démo ajoutées avec succès !');
  } catch (error) {
    console.error('Erreur lors de l\'initialisation des données de démo:', error);
    throw error;
  }
};
