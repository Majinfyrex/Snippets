# Configuration Firebase - Guide détaillé

## Étape 1 : Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Connectez-vous avec votre compte Google
3. Cliquez sur **"Ajouter un projet"** ou **"Add project"**
4. Donnez un nom à votre projet (ex: "mes-snippets" ou "snippets-manager")
5. Cliquez sur **Continuer**
6. (Optionnel) Désactivez Google Analytics pour simplifier - vous pouvez toujours l'activer plus tard
7. Cliquez sur **Créer le projet**
8. Attendez quelques secondes que Firebase crée votre projet
9. Cliquez sur **Continuer**

## Étape 2 : Activer Firestore Database

1. Dans le menu de gauche, cherchez **"Firestore Database"**
2. Cliquez sur **"Créer une base de données"** ou **"Create database"**
3. Vous verrez deux options :
   - **Mode production** : Nécessite des règles de sécurité (plus complexe)
   - **Mode test** : Permet toutes les lectures/écritures (parfait pour débuter)
4. Choisissez **"Commencer en mode test"** ou **"Start in test mode"**
5. Cliquez sur **Suivant**
6. Choisissez une région proche de vous :
   - Si vous êtes en Europe : **europe-west1** (Belgique) ou **europe-west3** (Francfort)
   - Si vous êtes en Amérique du Nord : **us-central1** ou **us-east1**
   - Si vous êtes ailleurs : choisissez la région la plus proche
7. Cliquez sur **Activer** ou **Enable**
8. Attendez quelques secondes que Firestore soit activé

## Étape 3 : Obtenir les clés de configuration

1. Dans le menu de gauche, cliquez sur l'icône **engrenage ⚙️** (Paramètres)
2. Cliquez sur **"Paramètres du projet"** ou **"Project settings"**
3. Faites défiler vers le bas jusqu'à la section **"Vos applications"** ou **"Your apps"**
4. Vous verrez une phrase : "Il n'y a aucune application dans votre projet"
5. Cliquez sur l'icône **Web** (symbole `</>`)
6. Donnez un surnom à votre application (ex: "snippets-app")
7. Ne cochez PAS "Configurer Firebase Hosting" (pas nécessaire pour le moment)
8. Cliquez sur **"Enregistrer l'application"** ou **"Register app"**
9. Vous verrez un bloc de code JavaScript qui ressemble à ceci :

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "mes-snippets-xxxxx.firebaseapp.com",
  projectId: "mes-snippets-xxxxx",
  storageBucket: "mes-snippets-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

10. **IMPORTANT** : Copiez ces valeurs, vous en aurez besoin !

## Étape 4 : Configurer l'application

1. Ouvrez le fichier `.env.local` à la racine de votre projet
2. Remplacez les valeurs par celles que vous avez copiées :

```env
VITE_FIREBASE_API_KEY=AIzaSyXxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=mes-snippets-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mes-snippets-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=mes-snippets-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

3. Enregistrez le fichier `.env.local`

## Étape 5 : Lancer l'application

1. Ouvrez un terminal dans le dossier du projet
2. Si le serveur n'est pas déjà lancé, exécutez :
   ```bash
   npm run dev
   ```
3. Ouvrez votre navigateur sur [http://localhost:3000](http://localhost:3000)
4. L'application devrait se charger et créer automatiquement 15 snippets de démo !

## Vérifier que tout fonctionne

1. Vous devriez voir la page avec le titre "Gestionnaire de Snippets"
2. Après quelques secondes, 15 cartes de snippets devraient apparaître
3. Dans la console Firebase (onglet Firestore Database), vous devriez voir une collection "snippets" avec 15 documents

## Règles de sécurité Firestore (Important !)

Par défaut, vous êtes en mode test qui expire après 30 jours. Voici comment le vérifier :

1. Allez dans **Firestore Database**
2. Cliquez sur l'onglet **"Règles"** ou **"Rules"**
3. Vous devriez voir :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2026, 2, 13);
    }
  }
}
```

Cette date indique quand le mode test expire. Pour prolonger ou sécuriser :

### Option 1 : Prolonger le mode test (simple)
Changez la date pour dans 30 jours de plus.

### Option 2 : Sécuriser (recommandé pour production)
Remplacez par ces règles qui permettent tout le monde de lire et écrire (pas d'authentification) :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /snippets/{snippetId} {
      allow read, write: if true;
    }
  }
}
```

### Option 3 : Ajouter l'authentification (avancé)
Pour l'instant, gardez l'option 1 ou 2. L'authentification pourra être ajoutée plus tard.

## Problèmes courants

### "Permission denied" ou "Missing or insufficient permissions"
- Vérifiez que vous êtes bien en mode test
- Vérifiez que la date d'expiration n'est pas dépassée
- Vérifiez que vos clés Firebase dans `.env.local` sont correctes

### "Firebase: Firebase App named '[DEFAULT]' already exists"
- Rechargez la page du navigateur
- Vérifiez qu'il n'y a qu'une seule initialisation Firebase dans le code

### Les snippets ne s'affichent pas
- Ouvrez la console du navigateur (F12) pour voir les erreurs
- Vérifiez que Firestore est bien activé
- Vérifiez que les clés Firebase sont correctes dans `.env.local`

### "Module not found" ou erreurs d'import
- Arrêtez le serveur (Ctrl+C)
- Relancez avec `npm run dev`

## Besoin d'aide ?

Si vous rencontrez des problèmes :
1. Vérifiez la console du navigateur (F12 > Console)
2. Vérifiez que toutes les étapes ont été suivies
3. Vérifiez que le fichier `.env.local` est bien à la racine du projet
4. Redémarrez le serveur après avoir modifié `.env.local`
