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
  orderBy,
  where
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Nom de la collection dans Firestore
const COLLECTION_NAME = 'snippets';

/**
 * Vérifier si un utilisateur peut modifier un snippet
 * @param {Object} snippet - Le snippet à vérifier
 * @param {string} userId - ID de l'utilisateur
 * @param {boolean} isAdmin - Si l'utilisateur est admin
 * @returns {boolean} true si l'utilisateur peut modifier
 */
export const canModifySnippet = (snippet, userId, isAdmin) => {
  // Admin peut tout modifier
  if (isAdmin) return true;

  // Utilisateur peut modifier uniquement ses snippets
  return snippet.createdBy === userId;
};

/**
 * Récupérer tous les snippets (selon les permissions)
 * @param {string} userId - ID de l'utilisateur connecté
 * @param {boolean} isAdmin - Si l'utilisateur est admin
 * @returns {Promise<Array>} Tableau des snippets accessibles
 */
export const getAllSnippets = async (userId, isAdmin) => {
  try {
    // Tout le monde voit tous les snippets (plus de filtre par userId)
    const snippetsQuery = query(
      collection(db, COLLECTION_NAME),
      orderBy('dateCreation', 'desc')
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
 * @param {string} userId - ID de l'utilisateur créateur
 * @param {string} userEmail - Email de l'utilisateur créateur
 * @returns {Promise<Object>} Le snippet créé avec son ID
 */
export const createSnippet = async (snippetData, userId, userEmail) => {
  try {
    // Valider les données requises
    if (!snippetData.titre || !snippetData.code || !snippetData.langage) {
      throw new Error('Les champs titre, code et langage sont requis');
    }

    if (!userId || !userEmail) {
      throw new Error('Utilisateur non authentifié');
    }

    // Préparer les données avec les timestamps et l'auteur
    const newSnippet = {
      titre: snippetData.titre,
      description: snippetData.description || '',
      code: snippetData.code,
      langage: snippetData.langage,
      tags: snippetData.tags || [],
      createdBy: userId,           // ID de l'auteur
      createdByEmail: userEmail,   // Email de l'auteur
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
 * @param {string} userId - ID de l'utilisateur
 * @param {boolean} isAdmin - Si l'utilisateur est admin
 * @returns {Promise<void>}
 */
export const updateSnippet = async (id, snippetData, userId, isAdmin) => {
  try {
    // Récupérer le snippet pour vérifier les permissions
    const snippet = await getSnippetById(id);

    // Vérifier les permissions
    if (!canModifySnippet(snippet, userId, isAdmin)) {
      throw new Error('Vous n\'avez pas la permission de modifier ce snippet');
    }

    const docRef = doc(db, COLLECTION_NAME, id);

    // Préparer les données à mettre à jour (sans modifier createdBy et createdByEmail)
    const updatedData = {
      ...snippetData,
      dateModification: Timestamp.now()
    };

    // Ne pas écraser les champs createdBy et createdByEmail
    delete updatedData.createdBy;
    delete updatedData.createdByEmail;

    await updateDoc(docRef, updatedData);
  } catch (error) {
    console.error('Erreur lors de la mise à jour du snippet:', error);
    throw error;
  }
};

/**
 * Supprimer un snippet
 * @param {string} id - ID du snippet à supprimer
 * @param {string} userId - ID de l'utilisateur
 * @param {boolean} isAdmin - Si l'utilisateur est admin
 * @returns {Promise<void>}
 */
export const deleteSnippet = async (id, userId, isAdmin) => {
  try {
    // Récupérer le snippet pour vérifier les permissions
    const snippet = await getSnippetById(id);

    // Vérifier les permissions
    if (!canModifySnippet(snippet, userId, isAdmin)) {
      throw new Error('Vous n\'avez pas la permission de supprimer ce snippet');
    }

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
 * @param {string} userId - ID de l'utilisateur admin
 * @param {string} userEmail - Email de l'utilisateur admin
 * @returns {Promise<void>}
 */
export const initializeDemoData = async (demoSnippets, userId, userEmail) => {
  try {
    // Vérifier si des snippets existent déjà
    const existingSnippets = await getAllSnippets(userId, true);

    // Si des snippets existent déjà, ne pas ajouter les données de démo
    if (existingSnippets.length > 0) {
      console.log('Des snippets existent déjà, pas de données de démo ajoutées');
      return;
    }

    // Ajouter tous les snippets de démo (assignés à l'admin)
    console.log('Ajout des données de démo...');
    const promises = demoSnippets.map(snippet =>
      createSnippet(snippet, userId, userEmail)
    );
    await Promise.all(promises);
    console.log('Données de démo ajoutées avec succès !');
  } catch (error) {
    console.error('Erreur lors de l\'initialisation des données de démo:', error);
    throw error;
  }
};
