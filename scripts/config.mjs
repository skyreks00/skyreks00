// Contenu du profil : c'est ce fichier qu'il faut modifier pour changer les textes.

export const login = 'skyreks00';

export const banner = {
  name: 'skyreks',
  phrases: [
    'développeur · étudiant à 42',
    'HTML · CSS · JavaScript',
    'C · Python',
  ],
};

// Clés de scripts/icons.json, regroupées par catégorie.
export const stack = [
  { label: 'Web', icons: ['html5', 'css3', 'javascript'] },
  { label: 'Langages', icons: ['c', 'python'] },
  { label: 'Outils', icons: ['git', 'gnubash'] },
];

export const iconLabels = { html5: 'HTML', css3: 'CSS' };

// Projets mis en avant. Étoiles, forks et langage sont relus sur GitHub à chaque mise à jour.
export const projects = [
  {
    repo: 'permis-online-free',
    title: 'Permis Online Free',
    description: 'Plateforme gratuite pour réviser le permis théorique belge : leçons, quiz par thème et examen blanc.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    // GitHub classe ce dépôt en HTML à cause des leçons ; le code de l'application est en JavaScript.
    language: 'JavaScript',
    link: { label: 'permisfree.be', url: 'https://www.permisfree.be' },
  },
  {
    repo: 'mini-moulinette',
    title: 'mini-moulinette',
    description: 'Testeur pour les exercices de la piscine 42 qui simule la moulinette.',
    tags: ['42', 'Shell', 'C'],
  },
];

// Langages ignorés dans la carte « Langages ».
export const excludedLanguages = ['Batchfile'];
