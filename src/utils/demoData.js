// Données de démo pour tester l'application
// 15 snippets variés avec différents langages

export const demoSnippets = [
  // React Snippets
  {
    titre: "Hook useState - Compteur simple",
    description: "Exemple basique d'utilisation du hook useState pour créer un compteur. Parfait pour comprendre la gestion d'état local dans React.",
    code: `import { useState } from 'react';

function Compteur() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
      <button onClick={() => setCount(count - 1)}>
        Décrémenter
      </button>
      <button onClick={() => setCount(0)}>
        Réinitialiser
      </button>
    </div>
  );
}

export default Compteur;`,
    langage: "jsx",
    tags: ["react", "hooks", "useState", "débutant"]
  },
  {
    titre: "Hook useEffect - Récupération de données API",
    description: "Utilisation de useEffect pour faire un appel API au chargement du composant. Montre la gestion du loading et des erreurs.",
    code: `import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // [] = exécuter une seule fois au montage

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`,
    langage: "jsx",
    tags: ["react", "hooks", "useEffect", "api", "fetch"]
  },
  {
    titre: "Formulaire contrôlé React",
    description: "Création d'un formulaire avec inputs contrôlés. Gestion de l'état du formulaire et de la soumission.",
    code: `import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Données du formulaire:', formData);
    // Envoyer les données à une API
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="nom"
        value={formData.nom}
        onChange={handleChange}
        placeholder="Votre nom"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Votre email"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Votre message"
      />
      <button type="submit">Envoyer</button>
    </form>
  );
}`,
    langage: "jsx",
    tags: ["react", "formulaire", "controlled-input", "état"]
  },
  {
    titre: "Custom Hook useLocalStorage",
    description: "Hook personnalisé pour synchroniser l'état React avec le localStorage du navigateur. Réutilisable dans toute l'application.",
    code: `import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  // Récupérer la valeur depuis localStorage
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Sauvegarder dans localStorage quand la valeur change
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

// Utilisation :
// const [name, setName] = useLocalStorage('userName', 'Anonyme');

export default useLocalStorage;`,
    langage: "jsx",
    tags: ["react", "custom-hook", "localStorage", "avancé"]
  },

  // JavaScript Snippets
  {
    titre: "Fonction Debounce",
    description: "Fonction utilitaire pour limiter le nombre d'appels d'une fonction. Très utile pour les champs de recherche en temps réel.",
    code: `function debounce(func, delay) {
  let timeoutId;

  return function(...args) {
    // Annuler le précédent timeout
    clearTimeout(timeoutId);

    // Créer un nouveau timeout
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Utilisation :
const handleSearch = debounce((searchTerm) => {
  console.log('Recherche :', searchTerm);
  // Appeler l'API de recherche
}, 300); // Attendre 300ms après la dernière frappe`,
    langage: "javascript",
    tags: ["javascript", "debounce", "performance", "utilitaire"]
  },
  {
    titre: "Async/Await avec gestion d'erreur",
    description: "Exemple d'utilisation moderne d'async/await pour les appels API avec try/catch pour gérer les erreurs proprement.",
    code: `async function fetchUserData(userId) {
  try {
    // Faire l'appel API
    const response = await fetch(\`https://api.example.com/users/\${userId}\`);

    // Vérifier si la réponse est OK
    if (!response.ok) {
      throw new Error(\`Erreur HTTP: \${response.status}\`);
    }

    // Convertir en JSON
    const data = await response.json();

    console.log('Données utilisateur:', data);
    return data;

  } catch (error) {
    console.error('Erreur lors de la récupération:', error);
    throw error; // Propager l'erreur
  }
}

// Utilisation :
fetchUserData(123)
  .then(user => console.log(user))
  .catch(err => console.error(err));`,
    langage: "javascript",
    tags: ["javascript", "async", "await", "fetch", "api"]
  },
  {
    titre: "Manipulation d'arrays (map, filter, reduce)",
    description: "Exemples de méthodes essentielles pour travailler avec des tableaux en JavaScript moderne.",
    code: `const produits = [
  { nom: 'Laptop', prix: 1000, categorie: 'Informatique' },
  { nom: 'Souris', prix: 25, categorie: 'Informatique' },
  { nom: 'Livre', prix: 15, categorie: 'Librairie' },
  { nom: 'Clavier', prix: 75, categorie: 'Informatique' }
];

// MAP : Transformer chaque élément
const noms = produits.map(p => p.nom);
// ['Laptop', 'Souris', 'Livre', 'Clavier']

// FILTER : Filtrer selon une condition
const informatique = produits.filter(p => p.categorie === 'Informatique');
// [Laptop, Souris, Clavier]

// REDUCE : Calculer une valeur unique
const total = produits.reduce((acc, p) => acc + p.prix, 0);
// 1115

// Combiner plusieurs méthodes
const totalInformatique = produits
  .filter(p => p.categorie === 'Informatique')
  .reduce((acc, p) => acc + p.prix, 0);
// 1100`,
    langage: "javascript",
    tags: ["javascript", "array", "map", "filter", "reduce"]
  },
  {
    titre: "Promise.all pour requêtes parallèles",
    description: "Exécuter plusieurs requêtes API en parallèle et attendre que toutes se terminent. Plus rapide que d'attendre une par une.",
    code: `async function fetchMultipleUsers(userIds) {
  try {
    // Créer un tableau de promesses
    const promises = userIds.map(id =>
      fetch(\`https://api.example.com/users/\${id}\`)
        .then(res => res.json())
    );

    // Attendre que toutes les promesses se terminent
    const users = await Promise.all(promises);

    console.log('Tous les utilisateurs:', users);
    return users;

  } catch (error) {
    console.error('Une des requêtes a échoué:', error);
  }
}

// Utilisation :
fetchMultipleUsers([1, 2, 3, 4, 5]);

// Note : Si une promesse échoue, Promise.all rejette immédiatement
// Pour continuer même en cas d'erreur, utiliser Promise.allSettled()`,
    langage: "javascript",
    tags: ["javascript", "promise", "async", "performance"]
  },

  // CSS/Tailwind Snippets
  {
    titre: "Centrer avec Flexbox",
    description: "La méthode la plus simple pour centrer un élément horizontalement et verticalement avec Flexbox.",
    code: `.container {
  display: flex;
  justify-content: center; /* Centre horizontalement */
  align-items: center;     /* Centre verticalement */
  min-height: 100vh;       /* Prend toute la hauteur de l'écran */
}

/* Avec Tailwind CSS : */
/* <div class="flex justify-center items-center min-h-screen"> */`,
    langage: "css",
    tags: ["css", "flexbox", "centrage", "layout"]
  },
  {
    titre: "Grid responsive 3 colonnes",
    description: "Créer une grille responsive qui s'adapte automatiquement : 1 colonne sur mobile, 2 sur tablette, 3 sur desktop.",
    code: `.grid-container {
  display: grid;
  gap: 1.5rem;

  /* 1 colonne par défaut (mobile) */
  grid-template-columns: 1fr;

  /* 2 colonnes sur tablette */
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* 3 colonnes sur desktop */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Avec Tailwind CSS : */
/* <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"> */`,
    langage: "css",
    tags: ["css", "grid", "responsive", "layout"]
  },
  {
    titre: "Animation fade-in au scroll",
    description: "Animation d'apparition en fondu quand un élément entre dans le viewport. Ajouter la classe avec JavaScript ou IntersectionObserver.",
    code: `.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

/* JavaScript pour ajouter la classe : */
/*
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});
*/`,
    langage: "css",
    tags: ["css", "animation", "scroll", "fade-in"]
  },

  // Node.js Snippets
  {
    titre: "Route Express basique avec GET et POST",
    description: "Création de routes Express simples pour récupérer et créer des données. Base d'une API REST.",
    code: `const express = require('express');
const router = express.Router();

// GET : Récupérer tous les utilisateurs
router.get('/users', async (req, res) => {
  try {
    // Récupérer depuis la base de données
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : Récupérer un utilisateur par ID
router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST : Créer un nouvel utilisateur
router.post('/users', async (req, res) => {
  const user = new User({
    name: req.body.name,
    email: req.body.email
  });

  try {
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;`,
    langage: "javascript",
    tags: ["nodejs", "express", "api", "rest"]
  },
  {
    titre: "Middleware d'authentification JWT",
    description: "Middleware Express pour vérifier qu'une requête contient un token JWT valide. Protège les routes privées.",
    code: `const jwt = require('jsonwebtoken');

// Middleware d'authentification
function authenticateToken(req, res, next) {
  // Récupérer le token depuis le header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  // Pas de token = accès refusé
  if (!token) {
    return res.status(401).json({ message: 'Token manquant' });
  }

  // Vérifier le token
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token invalide' });
    }

    // Ajouter les infos utilisateur à la requête
    req.user = user;
    next(); // Continuer vers la route suivante
  });
}

// Utilisation :
// router.get('/private', authenticateToken, (req, res) => {
//   res.json({ message: 'Données privées', user: req.user });
// });

module.exports = authenticateToken;`,
    langage: "javascript",
    tags: ["nodejs", "jwt", "authentification", "middleware"]
  },
  {
    titre: "Handler async pour gérer les erreurs",
    description: "Wrapper pour les routes async qui catch automatiquement les erreurs et les passe au middleware d'erreur Express.",
    code: `// Wrapper pour gérer les erreurs dans les routes async
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Utilisation SANS asyncHandler (répétitif) :
router.get('/users', async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    next(error); // Passer au middleware d'erreur
  }
});

// Utilisation AVEC asyncHandler (plus propre) :
router.get('/users', asyncHandler(async (req, res) => {
  const users = await User.find();
  res.json(users);
  // Les erreurs sont automatiquement catchées !
}));

// Plus besoin de try/catch dans chaque route
router.post('/users', asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
}));

module.exports = asyncHandler;`,
    langage: "javascript",
    tags: ["nodejs", "express", "error-handling", "async"]
  },

  // HTML Snippets
  {
    titre: "Card responsive avec image",
    description: "Template HTML/CSS d'une carte moderne et responsive pour afficher un produit, article ou profil.",
    code: `<div class="card">
  <img src="image.jpg" alt="Description" class="card-image">
  <div class="card-content">
    <h2 class="card-title">Titre de la carte</h2>
    <p class="card-description">
      Description courte du contenu de la carte.
      Peut contenir plusieurs lignes de texte.
    </p>
    <div class="card-footer">
      <span class="card-price">29.99€</span>
      <button class="card-button">Acheter</button>
    </div>
  </div>
</div>

<style>
.card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}

.card-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.card-content {
  padding: 1.5rem;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
}
</style>`,
    langage: "html",
    tags: ["html", "css", "card", "responsive", "component"]
  },
  {
    titre: "Formulaire avec validation HTML5",
    description: "Formulaire HTML avec validation native du navigateur. Pas besoin de JavaScript pour la validation basique.",
    code: `<form class="contact-form" method="post" action="/submit">
  <div class="form-group">
    <label for="name">Nom complet *</label>
    <input
      type="text"
      id="name"
      name="name"
      required
      minlength="2"
      placeholder="Jean Dupont"
    >
  </div>

  <div class="form-group">
    <label for="email">Email *</label>
    <input
      type="email"
      id="email"
      name="email"
      required
      placeholder="jean@example.com"
    >
  </div>

  <div class="form-group">
    <label for="phone">Téléphone</label>
    <input
      type="tel"
      id="phone"
      name="phone"
      pattern="[0-9]{10}"
      placeholder="0612345678"
      title="Entrez 10 chiffres"
    >
  </div>

  <div class="form-group">
    <label for="age">Âge</label>
    <input
      type="number"
      id="age"
      name="age"
      min="18"
      max="120"
    >
  </div>

  <div class="form-group">
    <label for="message">Message *</label>
    <textarea
      id="message"
      name="message"
      required
      minlength="10"
      rows="5"
    ></textarea>
  </div>

  <button type="submit">Envoyer</button>
</form>

<!-- Les attributs HTML5 comme required, minlength, pattern
     déclenchent la validation automatique du navigateur -->`,
    langage: "html",
    tags: ["html", "formulaire", "validation", "html5"]
  }
];
