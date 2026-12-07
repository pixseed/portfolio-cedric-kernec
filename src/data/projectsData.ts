import {
  ArrowSquareOutIcon,
  FilePdfIcon,
  FigmaLogoIcon,
  GithubLogoIcon,
  KanbanIcon,
} from "@phosphor-icons/react";

import { technologies } from "./technologiesData";
import type { Project } from "../types/projects";

import laSocketterieIllustration from "../assets/images/projects/la-socketterie/la-socketterie-main.webp";
import laSocketterieGantt from "../assets/images/projects/la-socketterie/la-socketterie-gantt.png";
import laSocketterieBacklog from "../assets/images/projects/la-socketterie/la-socketterie-backlog.png";
import laSocketterieKanban from "../assets/images/projects/la-socketterie/la-socketterie-kanban.png";
import laSocketterieKanbanByAssignee from "../assets/images/projects/la-socketterie/la-socketterie-kanban-by-assignee.png";
import trouveTonArtisanIllustration from "../assets/images/projects/trouve-ton-artisan/trouve-ton-artisan-main.webp";
import artisanHome from "../assets/images/projects/trouve-ton-artisan/trouve-ton-artisan-home.png";
import artisanCategoriesMenu from "../assets/images/projects/trouve-ton-artisan/trouve-ton-artisan-categories-menu.png";
import artisanList from "../assets/images/projects/trouve-ton-artisan/trouve-ton-artisan-artisan-list.png";
import artisanDetails from "../assets/images/projects/trouve-ton-artisan/trouve-ton-artisan-artisan-details.png";
import apiRussellIllustration from "../assets/images/projects/russell/russell-main.webp";
import apiRussellAuth from "../assets/images/projects/russell/russell-auth.png";
import apiRussellDashboard from "../assets/images/projects/russell/russell-dashboard-admin.png";
import apiRussellReservations from "../assets/images/projects/russell/russell-reservation-management.png";
import apiRussellSwagger from "../assets/images/projects/russell/russell-swagger.png";
import tifosiIllustration from "../assets/images/projects/tifosi/tifosi-main.webp";
import tifosiEerDiagram from "../assets/images/projects/tifosi/tifosi-eer-diagram.png";
import tifosiJoinQuery from "../assets/images/projects/tifosi/tifosi-join-query.png";
import tifosiAggregationQuery from "../assets/images/projects/tifosi/tifosi-aggregation-query.png";
import portfolioReactIllustration from "../assets/images/projects/portfolio-react/portfolio-react-main.webp";
import portfolioReactHome from "../assets/images/projects/portfolio-react/portfolio-react-home-desktop.png";
import portfolioReactServices from "../assets/images/projects/portfolio-react/portfolio-react-services-desktop.png";
import portfolioReactProjects from "../assets/images/projects/portfolio-react/portfolio-react-portfolio-desktop.png";
import portfolioReactContact from "../assets/images/projects/portfolio-react/portfolio-react-contact-desktop.png";
import portfolioReactLegalNotice from "../assets/images/projects/portfolio-react/portfolio-react-mentions-legales-desktop.png";
import touchePasAuKlaxonIllustration from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-main.webp";
import klaxonMcd from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-MCD.jpg";
import klaxonMld from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-MLD.png";
import klaxonLogin from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-login.png";
import klaxonUserHome from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-user-home.png";
import klaxonTripDetails from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-trip-details.png";
import klaxonTripCreate from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-trip-create.png";
import klaxonAdminDashboard from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-admin-dashboard.png";
import klaxonAdminTrips from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-admin-trips.png";
import klaxonAdminTripDelete from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-admin-trip-delete.png";
import klaxonAdminAgencies from "../assets/images/projects/touche-pas-au-klaxon/touche-pas-au-klaxon-admin-agencies.png";

/**
 * Projets présentés dans le portfolio.
 *
 * L'ordre des éléments détermine leur ordre initial d'affichage.
 * Les technologies sont référencées depuis technologiesData
 * pour conserver une source de données commune.
 */
export const projects: Project[] = [
  {
    id: "project1",
    categories: ["conception"],
    categoryLabel: "Planification & architecture",
    title: "La Socketterie",
    illustration: {
      src: laSocketterieIllustration,
      width: 1672,
      height: 941,
      alt: "Planification de La Socketterie dans GitHub Projects : diagramme de Gantt, backlog et tableau Kanban par responsable.",
    },
    images: [
      {
        src: laSocketterieBacklog,
        width: 1920,
        height: 888,
        alt: "Backlog de La Socketterie dans GitHub Projects : liste des Epics avec progression, codes WBS, statuts, phases, sprints et jalons.",
      },
      {
        src: laSocketterieKanban,
        width: 1920,
        height: 888,
        alt: "Tableau Kanban de La Socketterie dans GitHub Projects : tâches organisées par statut, avec regroupement par Epic et sélection des sprints.",
      },
      {
        src: laSocketterieKanbanByAssignee,
        width: 1920,
        height: 888,
        alt: "Kanban de La Socketterie regroupé par responsable : répartition des tâches, charges prévisionnelles, priorités et dates de réalisation.",
      },
      {
        src: laSocketterieGantt,
        width: 1920,
        height: 888,
        alt: "Diagramme de Gantt de La Socketterie dans GitHub Projects, avec les tâches d'analyse des besoins et de préparation du développement.",
      },
    ],
    introduction:
      "Préparation du développement d'une plateforme e-commerce, de l'analyse des besoins à l'organisation des différentes étapes du projet.",
    description:
      "La Socketterie est un projet de création d'une boutique en ligne pour une entreprise souhaitant développer son activité commerciale. Mon travail a consisté à préparer sa réalisation en définissant un cadre fonctionnel, technique et organisationnel, tout en tenant compte des ressources disponibles et des échéances imposées.",
    problematic:
      "Comment organiser le développement d'une plateforme e-commerce dans un calendrier contraint, avec une première version fonctionnelle attendue avant la livraison complète du projet ?",
    solution:
      "Élaboration d'une stratégie de développement progressive, avec une priorisation des fonctionnalités essentielles, une organisation du travail en tâches et une planification adaptée aux différentes échéances.",
    technicalPoints: [
      {
        title: "Architecture applicative",
        description:
          "Définition d'une architecture séparant l'interface React, l'API Express et la base de données MySQL.",
      },
      {
        title: "Backlog & User Stories",
        description:
          "Décomposition des besoins en fonctionnalités et critères d'acceptation pour structurer le travail de développement.",
      },
      {
        title: "Planification & dépendances",
        description:
          "Construction d'un diagramme de Gantt intégrant les étapes du projet, leurs dépendances et les jalons de livraison.",
      },
      {
        title: "Estimation budgétaire",
        description:
          "Évaluation des charges de travail et des coûts nécessaires à la réalisation du projet.",
      },
    ],
    featuredTechnologies: [
      technologies.html,
      technologies.css,
      technologies.github,
      technologies.markdown,
    ],
    technologies: [
      technologies.html,
      technologies.css,
      technologies.github,
      technologies.markdown,
    ],
    links: [
      {
        label: "Voir le dépôt",
        icon: GithubLogoIcon,
        href: "https://github.com/pixseed/kernec-cedric-devoir-9-planifier-le-developpement-d-un-site-de-vente",
      },
      {
        label: "Voir la planification",
        icon: KanbanIcon,
        href: "https://github.com/users/pixseed/projects/3/views/1",
      },
      {
        label: "Consulter le dossier projet",
        icon: FilePdfIcon,
        href: "/documents/la-socketterie-project.pdf",
      },
    ],
  },
  {
    id: "project2",
    categories: ["fullstack", "frontend", "backend"],
    categoryLabel: "Full-stack",
    title: "Trouve ton artisan",
    introduction:
      "Une plateforme web permettant aux particuliers de rechercher des artisans en Auvergne-Rhône-Alpes et de trouver un professionnel adapté à leurs besoins.",
    description:
      "Réalisée dans le cadre de ma formation, cette application full-stack couvre l'ensemble du processus de développement, de la conception des maquettes à la mise en production. Elle propose une interface responsive permettant de découvrir les artisans les mieux notés, d'effectuer des recherches par spécialité ou localisation, de consulter leurs profils et de les contacter.",
    problematic:
      "Comment faciliter la mise en relation entre particuliers et artisans locaux, tout en proposant une expérience de recherche intuitive, accessible et adaptée à tous les écrans ?",
    solution:
      "Conception d'une application reposant sur une interface React, une API REST Express et une base de données MySQL. Cette architecture permet de centraliser les informations des artisans et de proposer une recherche dynamique, des fiches détaillées et un formulaire de contact.",
    technicalPoints: [
      {
        title: "Architecture en couches",
        description:
          "Séparation des responsabilités côté serveur entre routes, contrôleurs, services, repositories et modèles.",
      },
      {
        title: "Modélisation relationnelle",
        description:
          "Conception d'une base MySQL reliant catégories, spécialités et artisans, avec gestion des associations via Sequelize.",
      },
      {
        title: "Sécurisation de l'API",
        description:
          "Validation des entrées, gestion centralisée des erreurs, limitation des requêtes et configuration des accès CORS.",
      },
      {
        title: "Qualité & déploiement",
        description:
          "Tests des endpoints avec Postman, vérifications de conformité et déploiement indépendant du front-end, de l'API et de la base de données.",
      },
    ],
    featuredTechnologies: [
      technologies.react,
      technologies.nodeJs,
      technologies.express,
      technologies.mySql,
    ],
    technologies: [
      technologies.react,
      technologies.sass,
      technologies.nodeJs,
      technologies.express,
      technologies.sequelize,
      technologies.mySql,
    ],
    illustration: {
      src: trouveTonArtisanIllustration,
      width: 1672,
      height: 941,
      alt: "Trouve ton artisan sur ordinateur, tablette et mobile : liste des artisans, sélection des mieux notés et fiche d'une chocolaterie.",
    },
    images: [
      {
        src: artisanHome,
        width: 1920,
        height: 966,
        alt: "Accueil de Trouve ton artisan : étapes pour trouver un professionnel et sélection des trois artisans du mois avec notes, spécialités et villes.",
      },
      {
        src: artisanCategoriesMenu,
        width: 1920,
        height: 966,
        alt: "Menu des catégories ouvert dans Trouve ton artisan : Alimentation, Bâtiment, Fabrication et Services.",
      },
      {
        src: artisanList,
        width: 1920,
        height: 966,
        alt: "Liste des artisans avec recherche, filtres par catégorie et cartes présentant chaque professionnel, sa note, sa spécialité et sa ville.",
      },
      {
        src: artisanDetails,
        width: 1920,
        height: 966,
        alt: "Fiche d'Orville Salmons, chauffagiste à Evian : présentation, note, galerie de photos et formulaire de contact.",
      },
    ],
    links: [
      {
        label: "Voir le dépôt",
        icon: GithubLogoIcon,
        href: "https://github.com/pixseed/devoir-bilan-trouve-ton-artisan",
      },
      {
        label: "Voir le projet",
        icon: ArrowSquareOutIcon,
        href: "https://auvergnerhonealpes-trouve-ton-artisan.netlify.app/",
      },
      {
        label: "Voir la maquette",
        icon: FigmaLogoIcon,
        href: "https://www.figma.com/design/C0moU99nW9cfFlHHRzYXxc/Kernec_Cedric_Devoir_Bilan_Trouve_Ton_Artisan?node-id=38-3103&t=fcY6xDrTEQbigvnm-1",
      },
    ],
  },
  {
    id: "project3",
    categories: ["backend", "frontend"],
    categoryLabel: "Back-end / API",
    title: "Port de plaisance Russell",
    introduction:
      "Une API REST sécurisée accompagnée d'une interface d'administration pour gérer les emplacements, les réservations et les utilisateurs d'un port de plaisance.",
    description:
      "Développée dans le cadre de ma formation, cette application centralise la gestion quotidienne d'un port de plaisance. Elle permet aux administrateurs de consulter et modifier les données des catways, de gérer les réservations et les comptes utilisateurs, ainsi que de vérifier la disponibilité des emplacements. L'ensemble repose sur une API documentée et accessible depuis une interface web interne.",
    problematic:
      "Comment centraliser la gestion d'un port de plaisance tout en garantissant la cohérence des réservations, la protection des données et la fiabilité des opérations administratives ?",
    solution:
      "Développement d'une architecture modulaire associant une API Express, une base MongoDB et une interface d'administration. Les opérations sensibles sont protégées par un système d'authentification, tandis que des contrôles métier encadrent la gestion des emplacements et des réservations.",
    technicalPoints: [
      {
        title: "Authentification JWT avancée",
        description:
          "Gestion des Access Tokens et Refresh Tokens, avec renouvellement des sessions et protection des routes sensibles.",
      },
      {
        title: "Contrôle des disponibilités",
        description:
          "Vérification des emplacements et des périodes de réservation pour encadrer leur attribution.",
      },
      {
        title: "Opérations sensibles sécurisées",
        description:
          "Vérifications préalables aux suppressions multiples de catways et de réservations.",
      },
      {
        title: "Documentation & tests API",
        description:
          "Documentation OpenAPI 3 avec Swagger et collection Postman configurée pour les environnements de développement et de production.",
      },
    ],
    featuredTechnologies: [
      technologies.nodeJs,
      technologies.express,
      technologies.mongoDb,
      technologies.jwt,
    ],
    technologies: [
      technologies.nodeJs,
      technologies.express,
      technologies.mongoDb,
      technologies.mongoose,
      technologies.jwt,
      technologies.javascript,
      technologies.css,
      technologies.esLint,
      technologies.postman,
      technologies.render,
    ],
    illustration: {
      src: apiRussellIllustration,
      width: 1672,
      height: 941,
      alt: "Interface du port de plaisance Russell : tableau de bord, liste des réservations et documentation de l'API dans Swagger.",
    },
    images: [
      {
        src: apiRussellAuth,
        width: 1920,
        height: 1080,
        alt: "Page de connexion à l'interface de gestion du port Russell : photographie du port et formulaire avec champs e-mail et mot de passe.",
      },
      {
        src: apiRussellDashboard,
        width: 1920,
        height: 1080,
        alt: "Tableau de bord d'administration Russell : réservations en cours et à venir avec clients, bateaux, catways, dates et statuts.",
      },
      {
        src: apiRussellReservations,
        width: 1920,
        height: 1080,
        alt: "Gestion des réservations Russell : liste filtrable par catway, client ou bateau et dates, avec actions d'ajout, de consultation, de modification et de suppression.",
      },
      {
        src: apiRussellSwagger,
        width: 1920,
        height: 1080,
        alt: "Documentation Swagger de l'API Russell : endpoints d'authentification et de gestion des utilisateurs, avec indication des routes protégées.",
      },
    ],
    links: [
      {
        label: "Voir le dépôt",
        icon: GithubLogoIcon,
        href: "https://github.com/pixseed/devoir-6-api-russell",
      },
      {
        label: "Voir le projet",
        icon: ArrowSquareOutIcon,
        href: "https://kernec-cedric-devoir-6-api-russell.onrender.com/",
      },
    ],
  },
  {
    id: "project4",
    categories: ["backend"],
    categoryLabel: "Base de données",
    title: "Tifosi",
    introduction:
      "Conception d'une base de données relationnelle MySQL pour organiser et exploiter les informations d'un restaurant spécialisé dans les focaccias.",
    description:
      "Réalisé dans le cadre de ma formation, ce projet consiste à concevoir la structure de données d'un restaurant fictif. Il couvre la gestion des produits, de leur composition, des menus et des achats clients. Des scripts SQL permettent de créer la base, d'y intégrer les données fournies et d'effectuer différentes recherches et analyses.",
    problematic:
      "Comment structurer des données interdépendantes afin de garantir leur cohérence et de permettre leur consultation sans duplication inutile des informations ?",
    solution:
      "Création d'un schéma relationnel MySQL organisé autour de tables principales et de tables de liaison. L'utilisation de contraintes d'intégrité et de scripts SQL permet de fiabiliser les relations, d'initialiser les données et de répondre aux besoins d'interrogation.",
    technicalPoints: [
      {
        title: "Modélisation des relations",
        description:
          "Création de 9 tables, dont 3 tables de liaison pour représenter les associations plusieurs-à-plusieurs.",
      },
      {
        title: "Intégrité référentielle",
        description:
          "Mise en place de clés primaires simples ou composites, de clés étrangères et de contraintes d'unicité.",
      },
      {
        title: "Requêtes SQL avancées",
        description:
          "Exploitation des données avec des jointures, agrégations, sous-requêtes et filtres conditionnels.",
      },
      {
        title: "Validation des résultats",
        description:
          "Documentation de 10 requêtes avec comparaison des résultats attendus et obtenus pour vérifier leur exactitude.",
      },
    ],
    featuredTechnologies: [technologies.sql, technologies.mySql],
    technologies: [technologies.sql, technologies.mySql],
    illustration: {
      src: tifosiIllustration,
      width: 1672,
      height: 941,
      alt: "Schéma relationnel de Tifosi reliant produits, menus et clients, accompagné d'une requête SQL recherchant les ingrédients d'une focaccia.",
    },
    images: [
      {
        src: tifosiEerDiagram,
        width: 1804,
        height: 425,
        alt: "Diagramme EER de Tifosi : neuf tables et leurs relations reliant les ingrédients aux focaccias, les marques aux boissons et les menus aux achats des clients.",
      },
      {
        src: tifosiJoinQuery,
        width: 1325,
        height: 745,
        alt: "Requête SQL avec jointures entre les tables focaccia, comprend et ingredient, affichant les sept ingrédients de la Raclaccia dans MySQL Workbench.",
      },
      {
        src: tifosiAggregationQuery,
        width: 1325,
        height: 745,
        alt: "Requête SQL avec COUNT et GROUP BY dans MySQL Workbench, affichant le nombre d'ingrédients pour chacune des huit focaccias.",
      },
    ],
    links: [
      {
        label: "Voir le dépôt",
        icon: GithubLogoIcon,
        href: "https://github.com/pixseed/devoir-7-tifosi",
      },
    ],
  },
  {
    id: "project5",
    categories: ["frontend"],
    categoryLabel: "Front-end",
    title: "Portfolio React",
    introduction:
      "Un portfolio professionnel multi-pages développé avec React, associant navigation dynamique, composants réutilisables et design responsive.",
    description:
      "Réalisé dans le cadre de ma formation, ce projet consiste à développer un site vitrine destiné à présenter le profil, les compétences, les services et les réalisations d'un développeur web. Il comprend cinq pages, un formulaire de contact et une modale interactive affichant des informations issues de GitHub. Une attention particulière a été portée à l'expérience utilisateur sur les différents formats d'écran.",
    problematic:
      "Comment concevoir un portfolio professionnel offrant une navigation fluide et une présentation claire des informations, tout en garantissant une expérience accessible sur mobile, tablette et ordinateur ?",
    solution:
      "Développement d'une application React structurée autour de composants modulaires et d'une navigation multi-pages avec React Router. L'utilisation de Bootstrap facilite l'adaptation responsive, tandis qu'un travail sur la structure HTML, les interactions et les métadonnées contribue à améliorer l'accessibilité et le référencement.",
    technicalPoints: [
      {
        title: "Architecture de composants",
        description:
          "Organisation de l'interface en composants réutilisables, avec centralisation des données pour faciliter la maintenance.",
      },
      {
        title: "Intégration de l'API GitHub",
        description:
          "Récupération et affichage dynamique des informations d'un profil GitHub dans une modale interactive.",
      },
      {
        title: "Accessibilité & référencement",
        description:
          "Utilisation d'une structure HTML sémantique, d'attributs ARIA et de métadonnées adaptées aux moteurs de recherche.",
      },
      {
        title: "Audits & conformité",
        description:
          "Validation W3C et audits Lighthouse, avec des scores de 100/100 sur les quatre critères en version desktop.",
      },
    ],
    featuredTechnologies: [
      technologies.react,
      technologies.reactRouter,
      technologies.vite,
      technologies.bootstrap,
    ],
    technologies: [
      technologies.react,
      technologies.reactRouter,
      technologies.vite,
      technologies.bootstrap,
      technologies.esLint,
      technologies.prettier,
      technologies.git,
      technologies.github,
      technologies.githubApi,
    ],
    illustration: {
      src: portfolioReactIllustration,
      width: 1672,
      height: 941,
      alt: "Portfolio de John Doe sur ordinateur, tablette et mobile : accueil avec compétences, galerie de réalisations et formulaire de contact.",
    },
    images: [
      {
        src: portfolioReactHome,
        width: 1920,
        height: 2282,
        alt: "Page d'accueil du Portfolio React de John Doe : présentation du développeur, section À propos et barres de compétences.",
      },
      {
        src: portfolioReactServices,
        width: 1920,
        height: 1438,
        alt: "Page Services du Portfolio React : trois cartes présentant l'UX design, le développement web et le référencement naturel.",
      },
      {
        src: portfolioReactProjects,
        width: 1920,
        height: 2237,
        alt: "Page Portfolio du Portfolio React : grille de six réalisations avec illustrations, descriptions, technologies et liens vers les sites.",
      },
      {
        src: portfolioReactContact,
        width: 1920,
        height: 1528,
        alt: "Page Contact du Portfolio React : formulaire de contact, coordonnées de John Doe et carte de localisation à Lyon.",
      },
      {
        src: portfolioReactLegalNotice,
        width: 1920,
        height: 1121,
        alt: "Page Mentions légales du Portfolio React : accordéon avec les rubriques Éditeur du site, Hébergeur et Crédits.",
      },
    ],
    links: [
      {
        label: "Voir le dépôt",
        icon: GithubLogoIcon,
        href: "https://github.com/pixseed/devoir-5-portfolio-react",
      },
    ],
  },
  {
    id: "project6",
    categories: ["fullstack", "frontend", "backend"],
    categoryLabel: "Full-stack / PHP",
    title: "Touche pas au klaxon",
    introduction:
      "Une application de covoiturage interne développée en PHP pour faciliter l'organisation des déplacements professionnels entre plusieurs agences.",
    description:
      "Réalisée dans le cadre de ma formation, cette application permet aux collaborateurs d'une entreprise de consulter les trajets disponibles et de proposer leurs propres déplacements. Elle intègre différents espaces selon le rôle de l'utilisateur, ainsi qu'un tableau de bord administratif pour superviser les trajets, les agences et les comptes utilisateurs.",
    problematic:
      "Comment faciliter le partage des trajets professionnels entre plusieurs agences, tout en assurant une gestion adaptée aux différents profils d'utilisateurs ?",
    solution:
      "Développement d'une application PHP orientée objet suivant le modèle MVC, avec une base de données MySQL et un système d'authentification. La séparation des responsabilités et la gestion des droits d'accès permettent d'organiser les fonctionnalités selon les rôles des utilisateurs.",
    technicalPoints: [
      {
        title: "Architecture MVC & POO",
        description:
          "Séparation des modèles, vues et contrôleurs, avec des classes abstraites et un chargement automatique PSR-4.",
      },
      {
        title: "Gestion des rôles & permissions",
        description:
          "Contrôle des accès selon le profil utilisateur et restriction des modifications aux trajets autorisés.",
      },
      {
        title: "Tests automatisés & analyse statique",
        description:
          "Tests des modèles avec PHPUnit sur une base dédiée et vérification du code avec PHPStan.",
      },
      {
        title: "Initialisation & documentation",
        description:
          "Automatisation de la création des données de démonstration et génération de la documentation technique avec PHPDocumentor.",
      },
    ],
    featuredTechnologies: [
      technologies.php,
      technologies.mySql,
      technologies.bootstrap,
      technologies.phpUnit,
    ],
    technologies: [
      technologies.php,
      technologies.mySql,
      technologies.bootstrap,
      technologies.sass,
      technologies.composer,
      technologies.bukiRouter,
      technologies.dotenv,
      technologies.phpStan,
      technologies.phpUnit,
      technologies.phpDocumentor,
      technologies.npm,
    ],
    illustration: {
      src: touchePasAuKlaxonIllustration,
      width: 1672,
      height: 941,
      alt: "Interfaces de Touche pas au klaxon : formulaire de création d'un trajet, connexion et tableau des trajets proposés.",
    },
    images: [
      {
        src: klaxonMcd,
        width: 1002,
        height: 410,
        alt: "Modèle conceptuel de données de Touche pas au klaxon : utilisateurs, trajets et agences, avec associations et cardinalités.",
      },
      {
        src: klaxonMld,
        width: 730,
        height: 513,
        alt: "Modèle relationnel de Touche pas au klaxon : tables users, trips et agencies, avec clés et relations entre conducteur, trajet et agences de départ et d'arrivée.",
      },
      {
        src: klaxonLogin,
        width: 1920,
        height: 968,
        alt: "Page de connexion de Touche pas au klaxon avec champs adresse e-mail et mot de passe.",
      },
      {
        src: klaxonUserHome,
        width: 1920,
        height: 969,
        alt: "Accueil utilisateur : tableau des trajets proposés avec villes, dates, horaires, places disponibles et actions de consultation ou de gestion.",
      },
      {
        src: klaxonTripDetails,
        width: 1920,
        height: 971,
        alt: "Fenêtre de détails d'un trajet affichant le conducteur, ses coordonnées et le nombre total de places.",
      },
      {
        src: klaxonTripCreate,
        width: 1920,
        height: 968,
        alt: "Formulaire de création d'un trajet avec coordonnées de l'auteur, agences, dates et horaires de départ et d'arrivée, et nombre de places.",
      },
      {
        src: klaxonAdminDashboard,
        width: 1920,
        height: 967,
        alt: "Tableau de bord administrateur avec compteurs et accès à la gestion des utilisateurs, des trajets et des agences.",
      },
      {
        src: klaxonAdminTrips,
        width: 1920,
        height: 969,
        alt: "Gestion administrative des trajets : tableau avec statuts Terminé ou À venir et actions de consultation, de modification et de suppression.",
      },
      {
        src: klaxonAdminTripDelete,
        width: 1920,
        height: 967,
        alt: "Confirmation de suppression d'un trajet avec récapitulatif du conducteur et du parcours, avertissement et boutons Annuler et Supprimer.",
      },
      {
        src: klaxonAdminAgencies,
        width: 1921,
        height: 968,
        alt: "Gestion administrative des agences : liste des villes avec actions de modification et de suppression et bouton Ajouter une agence.",
      },
    ],
    links: [
      {
        label: "Voir le dépôt",
        icon: GithubLogoIcon,
        href: "https://github.com/pixseed/kernec-cedric-devoir-10-mise-en-place-d-une-application-mvc-en-php",
      },
    ],
  },
];
