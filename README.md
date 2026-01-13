# Gestionnaire de Snippets

Une application moderne pour gérer vos snippets de code avec React, Vite, Tailwind CSS et Firebase.

## Fonctionnalités

- **Authentification sécurisée** avec Firebase Auth (email/password)
- **Système de rôles** : admin et utilisateur standard
- **Permissions granulaires** : les utilisateurs ne voient et ne modifient que leurs propres snippets
- Créer, modifier et supprimer des snippets
- Recherche en temps réel (titre, description, tags)
- Filtre par langage de programmation
- Coloration syntaxique du code
- Bouton "Copier le code" avec feedback visuel
- Interface moderne en mode sombre
- Design responsive (mobile, tablette, desktop)
- 15 snippets de démo pour tester l'application

## Technologies utilisées

- **React 19** - Bibliothèque UI
- **Vite** - Build tool rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **Firebase Firestore** - Base de données NoSQL
- **react-syntax-highlighter** - Coloration syntaxique
- **lucide-react** - Icônes modernes

## Installation

### 1. Cloner le projet

Les dépendances sont déjà installées. Si besoin de réinstaller :

\`\`\`bash
npm install
\`\`\`

### 2. Configurer Firebase

#### Étape 1 : Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur "Ajouter un projet"
3. Donnez un nom à votre projet (ex: "mes-snippets")
4. Désactivez Google Analytics (optionnel pour ce projet)
5. Cliquez sur "Créer le projet"

#### Étape 2 : Activer Firestore

1. Dans le menu de gauche, cliquez sur "Firestore Database"
2. Cliquez sur "Créer une base de données"
3. Choisissez le mode "Commencer en mode test" (pour le développement)
4. Choisissez une région proche de vous (ex: europe-west1)
5. Cliquez sur "Activer"

#### Étape 3 : Obtenir les clés de configuration

1. Cliquez sur l'icône "engrenage" ⚙️ > "Paramètres du projet"
2. Faites défiler jusqu'à "Vos applications"
3. Cliquez sur l'icône Web </> pour créer une app web
4. Donnez un nom à l'application (ex: "snippets-app")
5. Cochez "Configurer aussi Firebase Hosting" (optionnel)
6. Cliquez sur "Enregistrer l'application"
7. Copiez les valeurs de configuration

#### Étape 4 : Configurer les variables d'environnement

1. Ouvrez le fichier \`.env.local\` à la racine du projet
2. Remplacez les valeurs par vos propres clés Firebase :

\`\`\`env
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
\`\`\`

**IMPORTANT** : N'ajoutez JAMAIS de guillemets ou de virgules dans les valeurs !

#### Étape 5 : Activer l'authentification et appliquer les règles de sécurité

**Cette étape est OBLIGATOIRE pour que l'application fonctionne !**

Suivez le guide détaillé dans le fichier [FIRESTORE_RULES_SETUP.md](./FIRESTORE_RULES_SETUP.md) qui explique comment :
1. Activer l'authentification Email/Password dans Firebase
2. Appliquer les règles de sécurité Firestore
3. Vérifier que tout fonctionne correctement

### 3. Lancer l'application

\`\`\`bash
npm run dev
\`\`\`

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## Utilisation

### Connexion et inscription

Au premier lancement, vous devrez créer un compte :

1. Sur la page d'inscription, entrez votre email et un mot de passe (min. 6 caractères)
2. Cliquez sur "S'inscrire"
3. Vous serez automatiquement connecté

**Note importante** : L'email `benelgharib.zakarypro@gmail.com` est configuré comme administrateur et a accès à tous les snippets de tous les utilisateurs.

### Système de permissions

L'application utilise deux rôles :

#### Administrateur (`benelgharib.zakarypro@gmail.com`)
- ✅ Voir **tous** les snippets de tous les utilisateurs
- ✅ Navigation "Mes snippets" et "Tous les snippets"
- ✅ Modifier et supprimer **tous** les snippets
- 👑 Badge "ADMIN" affiché dans la navbar

#### Utilisateur standard
- ✅ Voir **uniquement ses propres** snippets
- ✅ Créer ses propres snippets
- ✅ Modifier et supprimer **uniquement ses propres** snippets
- ❌ Ne peut PAS voir les snippets des autres utilisateurs

### Premier lancement

Au premier lancement (après connexion), l'application chargera automatiquement 15 snippets de démo incluant :
- Exemples React (hooks useState, useEffect, formulaires, custom hooks)
- Exemples JavaScript (debounce, async/await, manipulation d'arrays)
- Exemples CSS/Tailwind (flexbox, grid, animations)
- Exemples Node.js (routes Express, middleware, error handling)
- Exemples HTML (cards, formulaires)

### Créer un snippet

1. Cliquez sur le bouton "Nouveau Snippet"
2. Remplissez le formulaire :
   - **Titre** : Nom descriptif du snippet
   - **Description** : À quoi sert ce code
   - **Langage** : Choisissez le langage de programmation
   - **Code** : Collez votre code
   - **Tags** : Mots-clés séparés par des virgules (ex: react, hooks, useState)
3. Cliquez sur "Créer le snippet"

### Rechercher des snippets

- Utilisez la barre de recherche pour trouver des snippets par titre, description ou tags
- Utilisez les boutons de filtre pour afficher uniquement les snippets d'un langage spécifique
- Les filtres sont cumulables (recherche + langage)

### Voir un snippet

1. Cliquez sur le bouton "Voir" d'une carte
2. Le code s'affiche avec la coloration syntaxique
3. Utilisez le bouton "Copier" pour copier le code dans votre presse-papier

### Modifier un snippet

1. Depuis la liste : cliquez sur le bouton "Modifier" (icône crayon)
2. Depuis le détail : cliquez sur le bouton "Modifier"
3. Modifiez les champs souhaités
4. Cliquez sur "Mettre à jour"

### Supprimer un snippet

1. Cliquez sur le bouton "Supprimer" (icône poubelle)
2. Confirmez la suppression dans la popup

## Structure du projet

\`\`\`
src/
├── components/          # Composants React
│   ├── Auth/           # Composants d'authentification
│   │   ├── LoginPage.jsx   # Page de connexion
│   │   └── SignupPage.jsx  # Page d'inscription
│   ├── Layout.jsx      # Structure de base de l'app
│   ├── Navbar.jsx      # Barre de navigation avec rôles
│   ├── CopyButton.jsx  # Bouton copier avec feedback
│   ├── SnippetCard.jsx # Carte d'aperçu d'un snippet
│   ├── SnippetDetail.jsx # Vue détaillée avec code
│   ├── SnippetForm.jsx # Formulaire création/édition
│   ├── SearchBar.jsx   # Barre de recherche
│   └── LanguageFilter.jsx # Filtre par langage
├── services/
│   ├── authService.js  # Fonctions d'authentification
│   └── snippetsService.js # Fonctions CRUD Firestore + permissions
├── hooks/
│   ├── useAuth.js      # Hook pour l'authentification
│   └── useSnippets.js  # Hook personnalisé pour gérer l'état
├── config/
│   └── firebase.js     # Configuration Firebase (Auth + Firestore)
├── utils/
│   ├── demoData.js     # 15 snippets de démo
│   └── languages.js    # Liste des langages supportés
├── App.jsx             # Composant principal avec routing et auth
├── main.jsx            # Point d'entrée
└── index.css           # Styles Tailwind + animations
\`\`\`

## Langages supportés

L'application supporte la coloration syntaxique pour :

- JavaScript
- React (JSX)
- TypeScript
- HTML
- CSS
- SCSS
- Python
- Java
- PHP
- SQL
- Bash
- JSON

## Scripts disponibles

- \`npm run dev\` - Lancer le serveur de développement
- \`npm run build\` - Build de production
- \`npm run preview\` - Prévisualiser le build de production

## Notes importantes

- Les clés Firebase dans \`.env.local\` ne doivent **jamais être commitées** sur Git
- Le fichier \`.gitignore\` est configuré pour ignorer les fichiers sensibles
- **Les règles de sécurité Firestore sont OBLIGATOIRES** pour que l'application fonctionne correctement
- L'email admin est défini dans deux endroits : \`firestore.rules\` et \`src/services/authService.js\`
- Les données de démo ne sont chargées qu'une seule fois au premier lancement (assignées à l'admin)
- Les snippets contiennent les champs \`createdBy\` et \`createdByEmail\` pour gérer les permissions

## Améliorations futures possibles

- Partage de snippets entre utilisateurs (avec permissions)
- Export des snippets (JSON, Markdown)
- Thème clair/sombre commutable
- Favoris et collections
- Statistiques d'utilisation
- Mode hors ligne (PWA)

## Support

Pour toute question ou problème :
1. Vérifiez que Firebase est bien configuré
2. Vérifiez la console du navigateur pour les erreurs
3. Vérifiez que les variables d'environnement sont correctes

Bon coding ! 🚀
