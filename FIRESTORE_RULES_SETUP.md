# Configuration des règles de sécurité Firestore

Ce guide vous explique comment appliquer les règles de sécurité Firestore pour protéger votre base de données.

## Pourquoi les règles de sécurité ?

Les règles de sécurité Firestore contrôlent qui peut lire et écrire dans votre base de données. Sans ces règles, n'importe qui pourrait accéder à tous vos snippets ou même les supprimer !

## Étapes pour appliquer les règles

### 1. Activer l'authentification Email/Password

Avant d'appliquer les règles, vous devez activer l'authentification Email/Password dans Firebase :

1. Allez sur la [Console Firebase](https://console.firebase.google.com/)
2. Sélectionnez votre projet
3. Dans le menu de gauche, cliquez sur **Authentication**
4. Cliquez sur l'onglet **Sign-in method**
5. Cliquez sur **Email/Password**
6. Activez **Email/Password** (premier bouton)
7. Cliquez sur **Enregistrer**

### 2. Appliquer les règles Firestore

1. Allez sur la [Console Firebase](https://console.firebase.google.com/)
2. Sélectionnez votre projet
3. Dans le menu de gauche, cliquez sur **Firestore Database**
4. Cliquez sur l'onglet **Règles** (Rules)
5. Vous verrez un éditeur de code avec les règles actuelles
6. **Supprimez tout le contenu actuel**
7. **Copiez-collez** le contenu du fichier `firestore.rules` qui se trouve à la racine du projet
8. Cliquez sur **Publier** (Publish)

### 3. Vérifier que les règles fonctionnent

Firebase affichera un message de confirmation. Si tout va bien, vous verrez :
- ✅ Règles publiées avec succès

Si vous voyez des erreurs :
- Vérifiez que vous avez bien copié **tout** le contenu du fichier `firestore.rules`
- Vérifiez qu'il n'y a pas de caractères en trop
- Assurez-vous que votre email admin est correct dans les règles

## Contenu des règles

Les règles définissent les permissions suivantes :

### Pour les **administrateurs** (votre email : benelgharib.zakarypro@gmail.com)
- ✅ Voir **tous** les snippets
- ✅ Créer des snippets
- ✅ Modifier **tous** les snippets
- ✅ Supprimer **tous** les snippets

### Pour les **utilisateurs normaux**
- ✅ Voir **uniquement leurs propres** snippets
- ✅ Créer des snippets
- ✅ Modifier **uniquement leurs propres** snippets
- ✅ Supprimer **uniquement leurs propres** snippets
- ❌ Ne peuvent PAS voir, modifier ou supprimer les snippets des autres utilisateurs

## Sécurité supplémentaire

Les règles empêchent également :
- 🔒 La modification des champs `createdBy` et `createdByEmail` (pour éviter qu'un utilisateur ne s'approprie le snippet d'un autre)
- 🔒 L'accès aux snippets pour les utilisateurs non authentifiés
- 🔒 La création de snippets au nom d'un autre utilisateur

## En cas de problème

Si après avoir appliqué les règles, vous ne pouvez plus créer de snippets :

1. Vérifiez que vous êtes bien connecté dans l'application
2. Vérifiez que l'authentification Email/Password est activée dans Firebase Console
3. Ouvrez la console du navigateur (F12) et vérifiez les erreurs
4. Assurez-vous que votre email dans les règles correspond bien à votre email de connexion

Si vous voyez une erreur du type "Missing or insufficient permissions" :
- Vérifiez que les règles ont bien été publiées
- Vérifiez que votre email admin est correctement écrit dans les règles
- Déconnectez-vous et reconnectez-vous dans l'application

## Modifier l'email admin

Si vous voulez changer l'email admin ou ajouter plusieurs admins :

1. Ouvrez le fichier `firestore.rules`
2. Trouvez la section :
```javascript
function isAdmin() {
  return request.auth != null &&
         request.auth.token.email in [
           'benelgharib.zakarypro@gmail.com'
         ];
}
```
3. Modifiez ou ajoutez des emails :
```javascript
function isAdmin() {
  return request.auth != null &&
         request.auth.token.email in [
           'benelgharib.zakarypro@gmail.com',
           'autre.admin@example.com',
           'troisieme.admin@example.com'
         ];
}
```
4. Sauvegardez le fichier
5. Copiez-collez le nouveau contenu dans la Console Firebase
6. Cliquez sur **Publier**

**IMPORTANT** : N'oubliez pas de mettre à jour également le fichier `src/services/authService.js` avec les mêmes emails dans le tableau `ADMIN_EMAILS` !

## Ressources

- [Documentation Firebase sur les règles de sécurité](https://firebase.google.com/docs/firestore/security/get-started)
- [Guide de référence des règles Firestore](https://firebase.google.com/docs/firestore/security/rules-structure)
