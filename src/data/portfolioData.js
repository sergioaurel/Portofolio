// src/data/portfolioData.js

export const personalInfo = {
    name: "KPODO Aurel",
    title: "Développeur Web Full Stack",
    email: "josephaurelsergiokpodo@gmail.com",
    phone: "+229 01 96 75 08 90",
    location: "Cotonou, Benin",
    profileImage: "/src/assets/images/R.jpg", // Ajoutez votre photo
    
    // Réseaux sociaux
    social: {
      linkedin: "https://linkedin.com/in/josephaurelsergiokpodo",
      github: "https://github.com/sergioaurel",
      portfolio: "https://votre-site.com"
    },
  
    // Description courte pour l'accueil
    heroDescription: "Développeur passionné avec une années d'expérience dans la création d'applications web modernes. Spécialisé en React, Node.js et dans l'architecture de solutions scalables.",
  
    // Description longue pour la page À propos
    aboutDescription: [
      "Étudiant passionné en développement web en fin de formation, avec une solide maîtrise des technologies modernes et une soif d'apprendre qui me distingue. À travers mes projets académiques et personnels, j'ai développé une expertise pratique dans la création d'applications web innovantes, de sites vitrines professionnels aux systèmes de gestion complexes.",
      "Ma curiosité naturelle et ma détermination à exceller m'ont permis de maîtriser rapidement les frameworks actuels et de concevoir des solutions créatives aux défis techniques. Animé par l'envie de transformer des idées en réalités numériques, je recherche activement des opportunités pour mettre ma passion et mes compétences au service de projets ambitieux et contribuer à l'innovation technologique."
    ]
  }
  
  export const skills = {
    frontend: [
      "React.js",
      "JavaScript",
      "HTML5 / CSS3 / SASS",
      "Tailwind CSS / Bootstrap",
      "React Router",
      "Responsive Design"
    ],
    backend: [
      "Node.js / Express.js",
      "PHP / Laravel",
      "MongoDB",
    
    ],
    tools: [
      "Git / GitHub",
      " Vite",
      "Postman ",
      "VS Code / Cursor"
    ],
    soft: [
      "Travail en équipe",
      "Gestion de projet",
      "Résolution de problèmes",
      "Communication",
      "Apprentissage continu",
      "Leadership",
      "Adaptabilité"
    ]
  }
  
  export const experience = [
    {
      id: 1,
      title: "Développeur Full Stack Senior",
      company: "TechCorp Solutions",
      location: "Paris, France",
      period: "2023 - Présent",
      description: "Développement et maintenance d'applications web complexes pour des clients internationaux.",
      achievements: [
        "Développement d'une application e-commerce traitant 10K+ commandes/mois",
        "Migration d'une application legacy vers React/Node.js",
        "Mise en place d'une architecture microservices avec Docker",
        "Encadrement d'une équipe de 3 développeurs juniors"
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"]
    },
    {
      id: 2,
      title: "Développeur Frontend",
      company: "StartupX",
      location: "Lyon, France", 
      period: "2021 - 2023",
      description: "Création d'interfaces utilisateur modernes et responsives pour une startup fintech.",
      achievements: [
        "Développement de l'interface principale de l'application mobile-first",
        "Amélioration des performances : temps de chargement réduit de 40%",
        "Intégration d'APIs REST et implémentation d'un système d'authentification",
        "Collaboration étroite avec l'équipe UX/UI"
      ],
      technologies: ["React", "TypeScript", "Redux", "Material-UI", "Jest"]
    },
    {
      id: 3,
      title: "Développeur Web Junior",
      company: "WebAgency Pro",
      location: "Remote",
      period: "2020 - 2021", 
      description: "Développement de sites web et applications pour diverses PME.",
      achievements: [
        "Création de 15+ sites web responsives",
        "Développement d'une solution CMS personnalisée",
        "Optimisation SEO et amélioration des Core Web Vitals",
        "Formation aux bonnes pratiques du développement web"
      ],
      technologies: ["JavaScript", "PHP", "WordPress", "MySQL", "CSS"]
    }
  ]
  
  export const education = [
    {
      id: 1,
      degree: "Formation en Programmation Web",
      school: "École Internationale du Graphisme du Benin",
      location: "Cotonou, Benin",
      period: "2024 - 2025",
      description: "Spécialisation en développement web ",
      courses: ["Programmation orientée objet", "Base de données", "Gestion de projet"]
    },
    {
      id: 2,
      degree: "Licence Management de Projet",
      school: "ISM Adonai",
      location: "Cotnou, Benin", 
      period: "2020 - 2023",
      description: "Formation généraliste en gestion et pilotage de projets",
      courses: ["Management", "Planification", "Gestion des ressources", "Évaluation"]
    }   
  ]
  
  export const projects = [
    {
      id: 1,
      title: "Site Vitrine Benin Auto Ecole",
      description: "Site vitrine professionnel pour une auto-école béninoise présentant les formations au permis de conduire, l'équipe pédagogique, les tarifs et offrant des outils de contact avec système de devis en ligne.",
      longDescription: "Application full-stack développée avec HTML, CSS, JavaScript.",
      image: "/src/assets/images/beninautoecole.jpeg",
      technologies: ["React", "HTML", "CSS", "JS"],
      features: [
        "Présentation complète des formations au permis",
        "Galerie de véhicules d'apprentissage", 
        "Planning des cours en temps réel",
        "Formulaire de contact et devis en ligne",
        "Témoignages clients et taux de réussite",
        "Interface responsive mobile-friendly"
      ],
      github: "https://github.com/sergioaurel/Site-vitrine-Auto-Ecole-Benin-",
      demo: "https://site-vitrine-auto-ecole-benin.vercel.app",
      status: "Terminé",
      category: "Frontend"
    },
    {
      id: 2,
      title: "Plateforme Gestion d'Ecole",
      description: "Application de gestion scolaire complète avec inscription des élèves, paiement des frais de scolarité, organisation des classes, saisie des notes et authentification multi-profils (Admin, Enseignant, Secrétaire, Parent).    ",
      longDescription: "Application web Laravel professionnelle pour la gestion complète d'établissements scolaires avec inscription des élèves, suivi des paiements, organisation des classes, saisie des notes, authentification multi-profils et base de données MySQL intégrée.",
      image: "/src/assets/images/ecole.jpeg", 
      technologies: ["Laravel", "Tailwind CSS", "MySQL"],
      features: [
        "Inscription simplifiée des nouveaux élèves",
        "Portail parent pour suivi enfants",
        "Export des données en PDF/Excel",
        "Interface enseignant intuitive pour les notes",
        "Interface responsive et moderne",
       "Gestion administrative centralisée",
       "Rapports financiers et statistiques détaillés",
       "Génération automatique de bulletins PDF",
      ],
      github: "https://github.com/sergioaurel/Plateforme-Laravel-de-Gestion-d-Ecole-Prive",
      demo: "",
      status: "En cours", 
      category: "Backend"
    },
    // {
    //   id: 3,
    //   title: "Task Management App",
    //   description: "Application de gestion de tâches collaborative avec système de notifications en temps réel et gestion d'équipes.",
    //   longDescription: "Application full-stack avec React, Node.js et Socket.io pour les fonctionnalités temps réel. Système complet de gestion de projets avec assignation de tâches, délais et collaboration d'équipe.",
    //   image: "/src/assets/images/project3.jpg",
    //   technologies: ["React", "Node.js", "Socket.io", "PostgreSQL", "Redux"],
    //   features: [
    //     "Gestion de projets et tâches",
    //     "Collaboration en temps réel",
    //     "Système de notifications", 
    //     "Attribution de rôles utilisateurs",
    //     "Calendrier intégré",
    //     "Rapports de progression"
    //   ],
    //   github: "https://github.com/votre-username/task-manager",
    //   demo: "https://task-manager-demo.vercel.app",
    //   status: "En cours",
    //   category: "Full Stack"
    // },
    {
      id: 4,
      title: "Application de Gestion de Commerce",
      description: "Application de gestion commerciale complète avec gestion des produits, suivi de stock, système de ventes et rapports financiers automatisés.",
      longDescription: "Application de gestion commerciale développée en PHP Laravel avec base de données MySQL",
      image: "/src/assets/images/commerce.jpeg",
      technologies: ["PHP", "Laravel", "Tailwind CSS", "MYSQL"],
      features: [
        "Géolocalisation automatique",
        "Prévisions sur 7 jours",
        "Mode offline",
        "Notifications push",
        "Installation sur mobile",
        "Interface native-like"
      ],
      github: "https://github.com/sergioaurel/Projet-Laravel-Appli-Commerce",
      demo: "",
      status: "Terminé",
      category: "Backend"
    }
  ]
  
  export const certifications = [
    {
      id: 1,
      name: "AWS Certified Developer Associate",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialId: "AWS-123456789"
    },
    {
      id: 2,
      name: "React Developer Certification",
      issuer: "Meta",
      date: "2022",
      credentialId: "META-987654321"
    },
    {
      id: 3,
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2021",
      credentialId: "FCC-456789123"
    }
  ]