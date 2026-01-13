// Service d'authentification Firebase
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../config/firebase';

// Liste des emails admin (en dur pour commencer)
// Ces utilisateurs ont tous les droits sur l'application
const ADMIN_EMAILS = [
  'benelgharib.zakarypro@gmail.com'  // Email admin principal
];

/**
 * Vérifier si un email est admin
 * @param {string} email - Email de l'utilisateur
 * @returns {boolean} true si admin, false sinon
 */
export const isAdmin = (email) => {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
};

/**
 * Inscription d'un nouvel utilisateur
 * @param {string} email - Email de l'utilisateur
 * @param {string} password - Mot de passe (min 6 caractères)
 * @returns {Promise<Object>} Utilisateur créé
 */
export const signUp = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      isAdmin: isAdmin(userCredential.user.email)
    };
  } catch (error) {
    // Traduire les erreurs Firebase en français
    let errorMessage = 'Erreur lors de l\'inscription';

    switch (error.code) {
      case 'auth/email-already-in-use':
        errorMessage = 'Cet email est déjà utilisé';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email invalide';
        break;
      case 'auth/weak-password':
        errorMessage = 'Le mot de passe doit contenir au moins 6 caractères';
        break;
      case 'auth/operation-not-allowed':
        errorMessage = 'L\'authentification par email n\'est pas activée';
        break;
      default:
        errorMessage = error.message;
    }

    throw new Error(errorMessage);
  }
};

/**
 * Connexion d'un utilisateur existant
 * @param {string} email - Email de l'utilisateur
 * @param {string} password - Mot de passe
 * @returns {Promise<Object>} Utilisateur connecté
 */
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      isAdmin: isAdmin(userCredential.user.email)
    };
  } catch (error) {
    // Traduire les erreurs Firebase en français
    let errorMessage = 'Erreur lors de la connexion';

    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Aucun compte trouvé avec cet email';
        break;
      case 'auth/wrong-password':
        errorMessage = 'Mot de passe incorrect';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email invalide';
        break;
      case 'auth/user-disabled':
        errorMessage = 'Ce compte a été désactivé';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'Trop de tentatives. Réessayez plus tard';
        break;
      case 'auth/invalid-credential':
        errorMessage = 'Email ou mot de passe incorrect';
        break;
      default:
        errorMessage = error.message;
    }

    throw new Error(errorMessage);
  }
};

/**
 * Déconnexion de l'utilisateur actuel
 * @returns {Promise<void>}
 */
export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
    throw new Error('Erreur lors de la déconnexion');
  }
};

/**
 * Récupérer l'utilisateur actuellement connecté
 * @returns {Object|null} Utilisateur connecté ou null
 */
export const getCurrentUser = () => {
  const user = auth.currentUser;
  if (!user) return null;

  return {
    uid: user.uid,
    email: user.email,
    isAdmin: isAdmin(user.email)
  };
};

/**
 * Écouter les changements d'état d'authentification
 * @param {Function} callback - Fonction appelée lors des changements
 * @returns {Function} Fonction pour arrêter l'écoute
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      callback({
        uid: user.uid,
        email: user.email,
        isAdmin: isAdmin(user.email)
      });
    } else {
      callback(null);
    }
  });
};
