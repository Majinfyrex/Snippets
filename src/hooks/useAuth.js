// Hook personnalisé pour gérer l'authentification
import { useState, useEffect } from 'react';
import * as authService from '../services/authService';

/**
 * Hook pour gérer l'état d'authentification de l'utilisateur
 * @returns {Object} État et fonctions d'authentification
 */
function useAuth() {
  // État de l'utilisateur connecté
  const [user, setUser] = useState(null);

  // État de chargement (pendant la vérification initiale)
  const [loading, setLoading] = useState(true);

  // État d'erreur
  const [error, setError] = useState(null);

  /**
   * Écouter les changements d'état d'authentification
   * S'exécute une fois au montage du composant
   */
  useEffect(() => {
    // S'abonner aux changements d'authentification
    const unsubscribe = authService.onAuthChange((authUser) => {
      setUser(authUser);
      setLoading(false);
    });

    // Se désabonner lors du démontage du composant
    return () => unsubscribe();
  }, []);

  /**
   * Inscription d'un nouvel utilisateur
   * @param {string} email - Email
   * @param {string} password - Mot de passe
   * @returns {Promise<Object>} Utilisateur créé
   */
  const signUp = async (email, password) => {
    try {
      setError(null);
      const newUser = await authService.signUp(email, password);
      setUser(newUser);
      return newUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Connexion d'un utilisateur
   * @param {string} email - Email
   * @param {string} password - Mot de passe
   * @returns {Promise<Object>} Utilisateur connecté
   */
  const signIn = async (email, password) => {
    try {
      setError(null);
      const authUser = await authService.signIn(email, password);
      setUser(authUser);
      return authUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Déconnexion de l'utilisateur
   * @returns {Promise<void>}
   */
  const signOut = async () => {
    try {
      setError(null);
      await authService.signOut();
      setUser(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Déterminer si l'utilisateur est admin
  const isAdmin = user ? user.isAdmin : false;

  // Retourner l'état et les fonctions
  return {
    user,           // Utilisateur connecté { uid, email, isAdmin } ou null
    isAdmin,        // true si admin, false sinon
    loading,        // true pendant le chargement initial
    error,          // Message d'erreur s'il y en a
    signUp,         // Fonction d'inscription
    signIn,         // Fonction de connexion
    signOut         // Fonction de déconnexion
  };
}

export default useAuth;
