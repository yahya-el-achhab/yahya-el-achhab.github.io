// ========================================
// PAGE LOAD & TRANSITIONS
// ========================================
const page = document.querySelector('.page');
if (page) {
  requestAnimationFrame(() => page.classList.add('is-loaded'));
}

// ========================================
// THEME TOGGLE (Dark / Light)
// ========================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Charger le thème sauvegardé ou utiliser dark par défaut
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================
const navLinks = document.querySelectorAll('.nav-link');
const brandLink = document.querySelector('.brand');
const sections = document.querySelectorAll('section[id]');

// Update active nav on scroll
function updateActiveNav() {
  const scrollY = window.scrollY;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('is-active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('is-active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// Animation fluide pour navigation
function smoothScrollTo(target) {
  const element = document.querySelector(target);
  if (element) {
    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// Smooth scroll on nav click avec animation
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      smoothScrollTo(href);
    }
  });
});

// Smooth scroll pour le brand (accueil)
if (brandLink) {
  brandLink.addEventListener('click', (e) => {
    const href = brandLink.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      smoothScrollTo(href);
    }
  });
}

// ========================================
// LEGACY TRANSITIONS (kept for compatibility)
// ========================================
const transitionLinks = document.querySelectorAll('[data-transition]');
transitionLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('http')) {
      return;
    }
    event.preventDefault();
    if (page) {
      page.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 240);
    } else {
      window.location.href = href;
    }
  });
});

const revealItems = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
if (revealItems.length) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
}

// Animation progressive pour les éléments de liste
const staggerItems = document.querySelectorAll('.projects-grid .project-card, .cards .card, .about-interests .interest-card');
if (staggerItems.length) {
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, index * 100);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  staggerItems.forEach((item) => staggerObserver.observe(item));
}

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
if (filterButtons.length && projectCards.length) {
  // Vérifier si un filtre compétence est dans l'URL
  const urlParams = new URLSearchParams(window.location.search);
  const competenceFilter = urlParams.get('filtre');
  
  if (competenceFilter && competenceFilter !== 'tous') {
    // Activer le bon bouton de filtre
    filterButtons.forEach((btn) => {
      btn.classList.remove('active');
      if (btn.dataset.filter === competenceFilter) {
        btn.classList.add('active');
      }
    });
    
    // Filtrer les projets par compétence
    projectCards.forEach((card) => {
      const competences = card.dataset.competence || '';
      const categorie = card.dataset.categorie || '';
      const show = competences.includes(competenceFilter) || categorie === competenceFilter;
      card.style.display = show ? 'flex' : 'none';
    });
  }
  
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      const target = button.dataset.filter;
      projectCards.forEach((card) => {
        const competences = card.dataset.competence || '';
        const categorie = card.dataset.categorie || '';
        const show = target === 'tous' || categorie === target || competences.includes(target);
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });
}

const timeline = document.querySelector('.timeline');
const bubble = document.querySelector('.timeline-bubble');
if (timeline && bubble) {
  const updateBubble = () => {
    const rect = timeline.getBoundingClientRect();
    const scrollProgress = Math.min(Math.max((window.innerHeight * 0.3 - rect.top) / rect.height, 0), 1);
    const translateY = scrollProgress * (rect.height - 20);
    bubble.style.transform = `translateY(${translateY}px)`;
  };

  updateBubble();
  window.addEventListener('scroll', updateBubble, { passive: true });
  window.addEventListener('resize', updateBubble);
}

const timelineCards = document.querySelectorAll('.timeline-card');
if (timelineCards.length) {
  timelineCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-open');
    });
  });
}

const tiltTargets = document.querySelectorAll('.project-card, .skill-panel, .card, .timeline-card, .contact-wrap');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// Effet 3D désactivé - remplacé par un simple hover
if (tiltTargets.length && !prefersReducedMotion.matches) {
  tiltTargets.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-6px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
}

// Animation des barres de progression
const progressBars = document.querySelectorAll('.progress-fill');
if (progressBars.length) {
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const targetWidth = entry.target.dataset.width;
        setTimeout(() => {
          entry.target.style.width = targetWidth + '%';
        }, 200);
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  progressBars.forEach((bar) => progressObserver.observe(bar));
}

// Données des projets
const projectsData = {
  projet1: {
    title: "Maquette GTB (Gestion Technique du Bâtiment)",
    date: "BUT3 (2026)",
    image: "assets/img/projets/gtb_maquette.jpg",
    description: "Réalisation d'une maquette complète de Gestion Technique du Bâtiment reproduisant les équipements d'un bâtiment tertiaire : éclairage, chauffage et ventilation. L'ensemble des équipements communique avec un système de supervision centralisé qui permet de visualiser l'état de chaque zone et de piloter les installations à distance, avec des scénarios d'automatisation orientés économie d'énergie.",
    objectifs: "Intégrer la communication entre automates, capteurs et actionneurs via les protocoles du bâtiment (Modbus, KNX), développer une interface homme-machine de supervision temps réel, implémenter des scénarios d'automatisation (détection de présence, programmation horaire, régulation) et documenter l'architecture complète du système.",
    technologies: ["Modbus", "KNX", "Capteurs/Actionneurs", "Supervision / IHM"],
    resultat: "Maquette opérationnelle de bout en bout : la supervision centralise l'état de tous les équipements, l'IHM permet leur pilotage intuitif, et les scénarios d'automatisation (présence, horaires, optimisation énergétique) fonctionnent de manière fiable. Une documentation technique complète accompagne le système.",
    ressenti: "Projet particulièrement enrichissant qui m'a fait découvrir les enjeux de la domotique industrielle et de la performance énergétique des bâtiments. Mettre en œuvre concrètement les protocoles de communication et faire dialoguer des équipements hétérogènes m'a donné une vision globale des solutions GTB modernes.",
    autoEvaluation: 92,
    competence: "Intégrer Niveau 2"
  },
  projet2: {
    title: "Interception et décodage de trames ADS-B",
    date: "BUT3 (2025)",
    image: "assets/img/projets/adsb_tkinter.png",
    description: "Les avions de ligne émettent en continu des messages ADS-B sur la fréquence 1090 MHz contenant leur identité, position et altitude. À l'aide d'un récepteur radio logiciel (SDR), ce projet consistait à capter ces signaux réels, démoduler les trames reçues puis les décoder bit à bit selon le protocole Mode S afin de reconstituer en temps réel le trafic aérien de la zone.",
    objectifs: "Comprendre la structure d'une trame ADS-B (préambule, champ DF, données, CRC), mettre en place la chaîne de réception SDR, implémenter le décodage logiciel des messages, contrôler l'intégrité des données via le CRC pour éliminer les trames corrompues, et afficher les aéronefs détectés sur une carte interactive.",
    technologies: ["Python", "SDR (RTL-SDR)", "Traitement du signal", "Protocole Mode S / ADS-B"],
    resultat: "Chaîne de réception complète et fonctionnelle : les trames sont captées, validées par contrôle CRC puis décodées. Les avions survolant la région s'affichent en direct avec leur immatriculation, altitude et vitesse. Un rapport détaillant le protocole et les taux d'erreur a été produit.",
    ressenti: "Projet passionnant qui relève à la fois du traitement du signal et de l'informatique. Capter de vraies données émises par des avions en vol rend le travail très concret, et la partie vérification d'intégrité m'a fait prendre conscience de l'importance de fiabiliser une donnée avant de l'exploiter.",
    autoEvaluation: 89,
    competence: "Vérifier Niveau 3"
  },
  projet3: {
    title: "Variateur de vitesse connecté pour moteur CC",
    date: "BUT3 (2025)",
    image: "assets/img/projets/variateur_pcb3d.png",
    description: "Conception complète d'un variateur de vitesse pour moteur à courant continu, de l'étage de puissance jusqu'au pilotage à distance. La vitesse du moteur est commandée par hachage (PWM), mesurée en retour puis régulée, tandis qu'une interface connectée permet de fixer la consigne et de visualiser le comportement du moteur à distance.",
    objectifs: "Dimensionner et concevoir l'étage de puissance (hacheur, driver, protections), implémenter la commande PWM et la mesure de vitesse, mettre en place une boucle de régulation stable, développer l'interface de pilotage à distance et argumenter chaque choix technologique dans le dossier de conception.",
    technologies: ["KiCAD", "C/C++", "PWM / Hacheur", "Électronique de puissance", "Interface web"],
    resultat: "Variateur opérationnel avec une régulation de vitesse stable sur toute la plage de fonctionnement. Le pilotage à distance répond en temps réel et le dossier de conception justifie l'ensemble des choix (topologie du hacheur, fréquence de découpage, stratégie de régulation).",
    ressenti: "C'est le projet le plus complet que j'ai mené : il fallait maîtriser à la fois l'électronique de puissance, la programmation embarquée et la communication. Devoir justifier chaque choix technique m'a fait progresser dans ma démarche d'ingénierie.",
    autoEvaluation: 93,
    competence: "Concevoir Niveau 3"
  },
  projet4: {
    title: "Mise en service du Smart Gradator",
    date: "BUT3 (2025)",
    image: "assets/img/projets/gradator_cablage.png",
    description: "Le Smart Gradator est un équipement de gestion de puissance électrique permettant de moduler l'énergie fournie à une charge. Ce projet couvrait l'intégralité de sa mise en service : installation, câblage, paramétrage, campagne de mesures de vérification puis élaboration des procédures de maintenance pour garantir son bon fonctionnement dans la durée.",
    objectifs: "Réaliser le câblage et l'installation dans le respect des normes électriques, paramétrer le gradateur selon le cahier des charges, effectuer les mesures de contrôle à l'oscilloscope (formes d'onde, angles d'amorçage), diagnostiquer les écarts éventuels et rédiger les fiches de tests et de maintenance préventive.",
    technologies: ["Électronique de puissance", "Oscilloscope", "Multimètre", "Habilitation électrique", "Documentation technique"],
    resultat: "Équipement mis en service et pleinement opérationnel : toutes les mesures relevées sont conformes aux spécifications du constructeur. Les procédures de tests et le plan de maintenance rédigés permettent à un tiers de reprendre l'exploitation de l'équipement.",
    ressenti: "Une vraie expérience de terrain proche des conditions industrielles. La mise en service exige de la méthode : on ne branche rien au hasard, chaque étape est vérifiée et tracée. Mon habilitation électrique BR a pris tout son sens sur ce projet.",
    autoEvaluation: 87,
    competence: "Intégrer Niveau 1 / Maintenir Niveau 2"
  },
  projet5: {
    title: "Robot autonome détecteur d'obstacles",
    date: "BUT2 (2024)",
    image: "assets/img/projets/robot_chassis.png",
    description: "Réalisation d'un robot mobile disposant de deux modes de fonctionnement : un mode automatique, dans lequel il évolue seul dans un environnement inconnu, et un mode manuel permettant de le piloter directement. En mode autonome, ses capteurs à ultrasons balayent l'avant du châssis pour mesurer en permanence les distances, détecter les obstacles sur sa trajectoire et recalculer son itinéraire sans intervention humaine.",
    objectifs: "Concevoir le châssis et l'architecture électronique (motorisation, alimentation, capteurs), développer l'algorithme de détection et d'évitement d'obstacles, implémenter la bascule entre mode manuel (pilotage direct) et mode automatique (navigation autonome), calibrer les capteurs ultrasons pour fiabiliser les mesures, et valider le comportement du robot dans des parcours de difficulté croissante.",
    technologies: ["Arduino", "C/C++", "Capteurs ultrasons HC-SR04", "Pont en H / Moteurs CC", "Servomoteur"],
    resultat: "Robot opérationnel dans ses deux modes : en manuel, le pilotage répond avec précision ; en automatique, il détecte les obstacles de manière fiable, choisit la direction dégagée et poursuit sa route. Le comportement est reproductible d'un essai à l'autre, ce qui a été démontré lors des soutenances. Point d'orgue du projet : lors d'une course inter-élèves opposant tous les robots de la promotion, le mien a terminé à la 2ᵉ place. 🏆",
    ressenti: "Voir le robot se débrouiller seul dans un parcours qu'il ne connaît pas est extrêmement gratifiant. Ce projet m'a fait comprendre la difficulté de passer d'un algorithme qui marche « sur le papier » à un système fiable dans le monde réel, avec des capteurs bruités et des moteurs imprécis. Décrocher la 2ᵉ place de la course inter-élèves a été une belle récompense pour tout le travail de fiabilisation accompli.",
    autoEvaluation: 90,
    competence: "Concevoir Niveau 2"
  },
  projet6: {
    title: "Maquette domotique — Automate Unistream / UniLogic",
    date: "BUT1 (2023)",
    image: "assets/img/projets/domotique_maquette.png",
    description: "Mise en service d'une maquette reproduisant les équipements domotiques d'une habitation (éclairage, volets roulants, alarme), pilotée par un automate programmable Unistream. Le projet couvrait le câblage des entrées/sorties, le développement du programme automate sous UniLogic et la validation de chaque scénario de fonctionnement.",
    objectifs: "Câbler et configurer l'automate et ses modules d'E/S, développer les scénarios domotiques en langage Ladder sous UniLogic (gestion éclairage, commande des volets, logique d'alarme), tester méthodiquement chaque fonction et remettre la maquette en état après les essais.",
    technologies: ["Automate Unistream", "UniLogic", "Ladder", "Câblage industriel", "IHM"],
    resultat: "Maquette intégralement opérationnelle : tous les scénarios domotiques ont été validés par une campagne de tests fonctionnels documentée. L'interface de l'automate permet de piloter l'ensemble des équipements de la maquette.",
    ressenti: "Ma première rencontre avec les automates industriels, et une vraie révélation : c'est ce projet qui m'a donné envie de m'orienter vers l'automatisme. Passer du schéma électrique au système qui fonctionne réellement est très formateur.",
    autoEvaluation: 86,
    competence: "Vérifier Niveau 1 / Maintenir Niveau 1 / Intégrer Niveau 1"
  },
  projet7: {
    title: "SmartLight",
    date: "BUT1 (2023)",
    image: "assets/img/projets/smartlight_carte.png",
    description: "Conception d'un éclairage intelligent qui s'adapte tout seul à son environnement : la lumière s'allume automatiquement lorsqu'une présence est détectée, et son intensité se module en fonction de la luminosité ambiante mesurée, afin de n'apporter que l'éclairage nécessaire et de limiter la consommation d'énergie.",
    objectifs: "Concevoir le circuit électronique associant capteur de luminosité (photorésistance) et détecteur de présence (PIR), programmer la logique d'allumage et de gradation sur microcontrôleur, régler les seuils de déclenchement et assembler un prototype fonctionnel démontrable.",
    technologies: ["Arduino", "C/C++", "Capteur PIR", "Photorésistance (LDR)", "LED / PWM"],
    resultat: "Prototype fonctionnel validé : l'éclairage se déclenche à la détection de présence et sa gradation suit fidèlement la luminosité ambiante. La démarche complète (schéma, code, essais) a été documentée dans le dossier de projet.",
    ressenti: "Mon tout premier projet en GEII, celui qui m'a appris la démarche complète : partir d'un besoin, imaginer une solution, la câbler, la programmer et la tester. Une base essentielle sur laquelle je m'appuie encore aujourd'hui.",
    autoEvaluation: 86,
    competence: "Concevoir Niveau 1"
  },
  projet8: {
    title: "Automatisation des tickets Océane — Orange Wholesale France",
    date: "Projet professionnel — Alternance (2025 – 2026)",
    image: "assets/img/projets/oceane_automatisation.svg",
    description: "Chez Orange Wholesale France, la création, le suivi et la clôture des tickets Océane (l'outil qui permet de solliciter les techniciens) se faisaient entièrement à la main par les gestionnaires de commande FTTH : mêmes informations ressaisies pour chaque ticket, plusieurs outils à croiser pour trouver la bonne équipe technique, retours recopiés un par un dans les outils de pilotage. Le projet vise à confier ces tâches répétitives à un robot, pour que l'équipe puisse se concentrer sur les dossiers complexes et informer plus vite les opérateurs clients.",
    objectifs: "Analyser en détail le processus manuel pour repérer les étapes automatisables et les plus exposées aux erreurs humaines, rédiger le pas-à-pas complet du processus Océane qui sert de base au développement du robot, participer à la définition de son architecture et présenter l'avancement du projet chaque semaine en réunion.",
    technologies: ["Vador", "Grafic", "Océane", "Backpack", "Analyse de processus", "Cahier des charges"],
    resultat: "Pas-à-pas complet du processus rédigé et architecture du robot définie en trois niveaux : détection automatique des événements dans Vador, traitement automatique (création du ticket, identification de l'équipe technique, report des retours, clôture) et interface manuelle conservée pour les cas complexes. Ce travail pose les bases du développement et du déploiement du robot.",
    ressenti: "C'est la contribution dont je suis le plus fier sur mes deux années chez Orange. En tant qu'alternant, j'ai pu apporter quelque chose de concret et de durable à l'équipe. Présenter l'avancement chaque semaine m'a aussi appris à expliquer clairement mon travail."
  },
  projet9: {
    title: "Autoformation en cybersécurité — TryHackMe",
    date: "Projet personnel — En cours depuis décembre 2026",
    image: "assets/img/projets/autoformation_cyber.svg",
    description: "En parallèle, je me forme à la cybersécurité sur la plateforme TryHackMe, en commençant par le parcours Pre Security. Je documente ma progression régulièrement dans un dépôt GitHub public.",
    objectifs: "Acquérir les bases : fonctionnement d'un ordinateur et des systèmes d'exploitation, ligne de commande Linux, Windows, modèle client-serveur, virtualisation et cloud. Découvrir ensuite les différents domaines de la cybersécurité, côté attaque comme côté défense, avant de choisir une spécialité.",
    technologies: ["TryHackMe", "Linux", "Windows", "Réseaux", "Virtualisation", "Cloud"],
    resultat: "Parcours en cours. Ma progression est mise à jour régulièrement sur GitHub.",
    lien: { url: "https://github.com/yahya-el-achhab/tryhackme-journey", label: "Voir ma progression sur GitHub" }
  }
};

// Fonction pour ouvrir la modal
function openProjectModal(projectId) {
  console.log('Opening project modal for:', projectId);
  const modal = document.getElementById('projectModal');
  const project = projectsData[projectId];
  
  if (!project) {
    console.error('Project not found:', projectId);
    return;
  }
  
  console.log('Project found:', project);
  
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalDate').textContent = project.date;
  
  // Pas d'image de fond dans le header du modal
  const modalHeader = document.getElementById('modalHeader');
  if (modalHeader) {
    modalHeader.style.backgroundImage = '';
    modalHeader.style.backgroundSize = '';
    modalHeader.style.backgroundPosition = '';
    modalHeader.style.padding = '';
    modalHeader.style.borderRadius = '';
  }
  
  // Les 3 notes des barres
  const noteReussite = 100;
  const noteMaitrise = Math.min(project.autoEvaluation + 5, 100);
  const noteSatisfaction = Math.max(project.autoEvaluation - 5, 0);
  // La jauge circulaire = moyenne des 3 notes
  const moyenne = Math.round((noteReussite + noteMaitrise + noteSatisfaction) / 3);

  // Calcul pour la jauge circulaire (circonférence = 2 * PI * rayon)
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (moyenne / 100) * circumference;
  
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-section">
      <h3>Description</h3>
      <p>${project.description}</p>
    </div>
    <div class="modal-section">
      <h3>Objectifs</h3>
      <p>${project.objectifs}</p>
    </div>
    <div class="modal-section">
      <h3>Technologies utilisées</h3>
      <div class="modal-tags">
        ${project.technologies.map(tech => `<span class="modal-tag">${tech}</span>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <h3>Résultats obtenus</h3>
      <p>${project.resultat}</p>
    </div>
    ${project.ressenti ? `<div class="modal-section">
      <h3>Ressenti personnel</h3>
      <p>${project.ressenti}</p>
    </div>` : ''}
    ${project.autoEvaluation ? `<div class="modal-evaluation">
      <h4>Auto-évaluation</h4>
      <div class="eval-container">
        <div class="eval-bars">
          <div class="eval-bar-item">
            <div class="eval-bar-header">
              <span class="eval-bar-label">Réussite du projet</span>
              <span class="eval-bar-value">100%</span>
            </div>
            <div class="eval-progress-bar">
              <div class="eval-progress-fill" style="width: 100%"></div>
            </div>
          </div>
          <div class="eval-bar-item">
            <div class="eval-bar-header">
              <span class="eval-bar-label">Maîtrise du logiciel / langage</span>
              <span class="eval-bar-value">${noteMaitrise}%</span>
            </div>
            <div class="eval-progress-bar">
              <div class="eval-progress-fill" style="width: ${noteMaitrise}%"></div>
            </div>
          </div>
          <div class="eval-bar-item">
            <div class="eval-bar-header">
              <span class="eval-bar-label">Satisfaction</span>
              <span class="eval-bar-value">${noteSatisfaction}%</span>
            </div>
            <div class="eval-progress-bar">
              <div class="eval-progress-fill" style="width: ${noteSatisfaction}%"></div>
            </div>
          </div>
        </div>
        <div class="eval-circle-wrapper">
          <div class="eval-circle">
            <svg viewBox="0 0 150 150">
              <circle class="eval-circle-bg" cx="75" cy="75" r="${radius}"></circle>
              <circle class="eval-circle-fill" cx="75" cy="75" r="${radius}" 
                stroke-dasharray="${circumference}" 
                stroke-dashoffset="${offset}"></circle>
            </svg>
            <div class="eval-circle-text">
              <span class="eval-circle-percent">${moyenne}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>` : ''}
    <div class="modal-actions">
      ${project.lien ? `<a class="modal-action-btn btn-proof" href="${project.lien.url}" target="_blank" rel="noopener">${project.lien.label}</a>` : ''}
      ${proofsData[projectId] ? `<button class="modal-action-btn btn-proof" onclick="showProof('${projectId}')">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
        Voir les traces &amp; preuves
      </button>` : ''}
    </div>
  `;
  
  console.log('Modal element:', modal);
  console.log('Adding is-open class...');
  modal.classList.add('is-open');
  // Bloquer le scroll de la page pour que le modal reste fixe au centre
  document.body.style.overflow = 'hidden';
  // Forcer le scroll du modal en haut
  modal.scrollTop = 0;
  const modalContent = modal.querySelector('.modal-content');
  if (modalContent) modalContent.scrollTop = 0;
  
  // Force reflow
  setTimeout(() => {
    console.log('Modal display:', window.getComputedStyle(modal).display);
    console.log('Modal classes:', modal.className);
  }, 100);
}

// Fonction pour fermer la modal
function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  // Fermer aussi le panneau de preuves s'il est ouvert
  const proofPanel = document.getElementById('proofPanel');
  if (proofPanel) proofPanel.remove();
  // Rétablir le scroll de la page
  document.body.style.overflow = '';
}

// Données des preuves par projet
const proofsData = {
  projet1: [
    { type: 'photo', label: 'Maquette finale', image: 'assets/img/projets/gtb_maquette.jpg' },
    { type: 'photo', label: 'Schéma de la partie 230V', image: 'assets/img/projets/gtb_schema230v.png' },
    { type: 'photo', label: 'Mesure de tension', image: 'assets/img/projets/gtb_tension.jpg' }
  ],
  projet2: [
    { type: 'photo', label: 'Interface graphique Tkinter du décodeur', image: 'assets/img/projets/adsb_tkinter.png' },
    { type: 'photo', label: 'Antenne de réception montée à la fenêtre', image: 'assets/img/projets/adsb_antenne.png' },
    { type: 'photo', label: 'Validation des données décodées sur FlightRadar24', image: 'assets/img/projets/adsb_flightradar.png' }
  ],
  projet3: [
    { type: 'photo', label: 'Conception 3D du circuit imprimé sous KiCad', image: 'assets/img/projets/variateur_pcb3d.png' },
    { type: 'photo', label: 'Carte de puissance assemblée et soudée (MOSFET, driver TC4420, inductance)', image: 'assets/img/projets/variateur_carte.png' },
    { type: 'photo', label: 'Bobine d\'inductance réalisée (noyau RM10, ~655 µH mesurés)', image: 'assets/img/projets/variateur_bobine.png' },
    { type: 'photo', label: 'Page web de contrôle ESP8266 et matériel en test', image: 'assets/img/projets/variateur_esp8266.png' }
  ],
  projet4: [
    { type: 'photo', label: 'Câblage du gradateur avec rhéostat, oscilloscope et alimentation de laboratoire', image: 'assets/img/projets/gradator_cablage.png' },
    { type: 'photo', label: 'Smart Gradator câblé avec sonde de tension différentielle aux bornes du rhéostat', image: 'assets/img/projets/gradator_sonde.png' }
  ],
  projet5: [
    { type: 'photo', label: 'Châssis du robot et tableau de capteurs ultrason', image: 'assets/img/projets/robot_chassis.png' },
    { type: 'photo', label: 'Code Arduino — décodage des trames infrarouges (mode manuel)', image: 'assets/img/projets/robot_code_ir.png' },
    { type: 'photo', label: 'Relevé oscilloscope des signaux du récepteur de radiocommande', image: 'assets/img/projets/robot_oscillo.png' },
    { type: 'photo', label: 'Câblage de l\'afficheur LCD I2C sur Arduino Nano', image: 'assets/img/projets/robot_lcd.png' }
  ],
  projet6: [
    { type: 'photo', label: 'Maquette domotique pilotée par automate Unistream', image: 'assets/img/projets/domotique_maquette.png' },
    { type: 'photo', label: 'Programme Ladder UniLogic — Timer TP et sortie H2', image: 'assets/img/projets/domotique_ladder.png' },
    { type: 'photo', label: 'Vérification du câblage sur la maquette domotique', image: 'assets/img/projets/domotique_cablage.png' }
  ],
  projet7: [
    { type: 'photo', label: 'Carte électronique SmartLight', image: 'assets/img/projets/smartlight_carte.png' },
    { type: 'photo', label: 'Schéma électronique KiCad — carte SmartLight', image: 'assets/img/projets/smartlight_schema.png' }
  ]
};

// Fonction pour afficher les preuves
function showProof(projectId) {
  // Supprimer le panneau existant s'il y en a un
  const existing = document.getElementById('proofPanel');
  if (existing) {
    existing.remove();
    return;
  }

  const proofs = proofsData[projectId] || [];
  const project = projectsData[projectId];

  const panel = document.createElement('div');
  panel.id = 'proofPanel';
  panel.className = 'proof-panel';

  // Affichage des photos du projet avec leur légende
  panel.innerHTML = `
    <div class="proof-panel-header">
      <h4>Traces & Preuves — ${project.title}</h4>
      <button class="proof-close" onclick="document.getElementById('proofPanel').remove()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="proof-report-pages">
      ${proofs.map(p => `
        <div class="report-page-container">
          <div class="report-page-label">${p.label}</div>
          <img src="${p.image}" alt="${p.label}" class="report-page-image" loading="lazy" />
        </div>
      `).join('')}
    </div>
    <p class="proof-note">Photos et documents du projet réalisé.</p>
  `;

  // Insérer le panneau dans le modal-body
  const modalBody = document.getElementById('modalBody');
  modalBody.appendChild(panel);
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Fermer la modal en cliquant sur le fond
document.addEventListener('click', (e) => {
  const modal = document.getElementById('projectModal');
  if (modal && e.target === modal) {
    closeProjectModal();
  }
});

// Rendre toute la carte projet cliquable
document.querySelectorAll('.project-card[data-project]').forEach((card) => {
  card.addEventListener('click', () => {
    openProjectModal(card.dataset.project);
  });
});

// Fermer avec la touche Échap
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeSkillModal();
  }
});

// ========================================
// COMPÉTENCES INTERACTIVES - GRILLE
// ========================================
const skillModal = document.getElementById('skillModal');
const skillModalBody = document.getElementById('skillModalBody');

// Données des projets par compétence et niveau (liaison directe vers les projets)
const skillLevelProjects = {
  concevoir: {
    1: { id: "projet7" },
    2: { id: "projet5" },
    3: { id: "projet3" }
  },
  verifier: {
    1: { id: "projet6" },
    2: { id: "projet6" },
    3: { id: "projet2" }
  },
  maintenir: {
    1: { id: "projet6" },
    2: { id: "projet4" }
  },
  integrer: {
    1: { id: "projet4" },
    2: { id: "projet1" }
  }
};

const skillNames = {
  concevoir: "Concevoir",
  verifier: "Vérifier",
  maintenir: "Maintenir",
  integrer: "Intégrer"
};

// Gérer le clic sur les cases de niveau
const competenceLevels = document.querySelectorAll('.competence-level');
competenceLevels.forEach(level => {
  level.addEventListener('click', () => {
    const skill = level.dataset.skill;
    const niveau = level.dataset.niveau;
    openSkillModal(skill, niveau);
  });
});

// Gérer le clic sur les headers de compétences
const competenceHeaders = document.querySelectorAll('.clickable-header');
competenceHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const competence = header.dataset.competence;
    if (competence) {
      // Rediriger vers la page projets avec le filtre de compétence
      window.location.href = `projets.html?filtre=${competence}`;
    }
  });
});

function openSkillModal(skill, niveau) {
  const projectRef = skillLevelProjects[skill]?.[niveau];
  if (!projectRef) return;
  
  // Rediriger vers la page projets avec le projet en paramètre
  window.location.href = `projets.html?projet=${projectRef.id}`;
}

function closeSkillModal() {
  if (!skillModal) return;
  skillModal.classList.remove('is-open');
  document.body.style.overflow = '';
}

// Fermer la modal en cliquant sur le fond
document.addEventListener('click', (e) => {
  if (e.target === skillModal) {
    closeSkillModal();
  }
});

// Fermer avec Échap
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSkillModal();
  }
});

// ========================================
// COMPTEURS ANIMÉS (hero stats)
// ========================================
const statNumbers = document.querySelectorAll('.stat-number[data-count]');
if (statNumbers.length) {
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // easing easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach((el) => statsObserver.observe(el));
}

// ========================================
// BOUTON RETOUR EN HAUT
// ========================================
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 400);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========================================
// BARRE DE PROGRESSION DE LECTURE (premium)
// ========================================
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.appendChild(scrollProgress);
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}, { passive: true });

// ========================================
// FORMULAIRE DE CONTACT
// Renseignez FORMSPREE_ID (ex: 'xqkrgeyz') après création
// d'un formulaire gratuit sur https://formspree.io
// Tant que vide, l'envoi passe par mailto.
// ========================================
const FORMSPREE_ID = '';
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim() || 'Contact depuis le portfolio';
    const message = document.getElementById('contactMessage').value.trim();

    if (FORMSPREE_ID) {
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours…';
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name, email, _subject: subject, message })
        });
        if (res.ok) {
          contactForm.reset();
          submitBtn.textContent = 'Message envoyé ✓';
          setTimeout(() => {
            submitBtn.textContent = 'Envoyer le message';
            submitBtn.disabled = false;
          }, 4000);
        } else {
          throw new Error('Erreur serveur');
        }
      } catch (err) {
        submitBtn.textContent = "Erreur — réessayez";
        submitBtn.disabled = false;
      }
    } else {
      const body = `Nom : ${name}\nEmail : ${email}\n\n${message}`;
      window.location.href = `mailto:yahelachhab128@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });
}

// Détecter si un projet doit être affiché au chargement (depuis URL)
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const projetId = urlParams.get('projet');
  
  if (projetId && typeof openProjectModal === 'function') {
    // Attendre un peu que la page soit bien chargée
    setTimeout(() => {
      openProjectModal(projetId);
    }, 300);
  }
});
