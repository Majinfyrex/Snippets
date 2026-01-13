// Liste des langages de programmation supportés
// Utilisé pour le formulaire et les filtres

export const languages = [
  { value: 'javascript', label: 'JavaScript', color: 'bg-yellow-500' },
  { value: 'jsx', label: 'React (JSX)', color: 'bg-blue-500' },
  { value: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
  { value: 'html', label: 'HTML', color: 'bg-orange-500' },
  { value: 'css', label: 'CSS', color: 'bg-blue-400' },
  { value: 'scss', label: 'SCSS', color: 'bg-pink-500' },
  { value: 'python', label: 'Python', color: 'bg-green-500' },
  { value: 'java', label: 'Java', color: 'bg-red-500' },
  { value: 'php', label: 'PHP', color: 'bg-purple-500' },
  { value: 'sql', label: 'SQL', color: 'bg-teal-500' },
  { value: 'bash', label: 'Bash', color: 'bg-gray-500' },
  { value: 'json', label: 'JSON', color: 'bg-green-400' },
];

// Fonction helper pour obtenir la couleur d'un langage
export const getLanguageColor = (languageValue) => {
  const language = languages.find(lang => lang.value === languageValue);
  return language ? language.color : 'bg-gray-500';
};

// Fonction helper pour obtenir le label d'un langage
export const getLanguageLabel = (languageValue) => {
  const language = languages.find(lang => lang.value === languageValue);
  return language ? language.label : languageValue;
};
