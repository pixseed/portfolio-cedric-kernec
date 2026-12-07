# Portfolio de Cédric Kernec — PixSeed

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=61DAFB&labelColor=18182f)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white)
[![Portfolio](https://img.shields.io/badge/Portfolio-PixSeed-e174ff?logo=vercel&logoColor=white&labelColor=18182f)](https://cedric-kernec.vercel.app/)

Portfolio personnel de développeur web et web mobile, réalisé avec React, TypeScript et Sass. Cette application one-page présente mon profil, mon parcours, mes compétences et six projets de formation.

**[Consulter le portfolio](https://cedric-kernec.vercel.app/)** · **[Télécharger le CV](https://cedric-kernec.vercel.app/documents/cv-cedric-kernec.pdf)**

## Aperçu du portfolio

### Accueil sur desktop

![Accueil du portfolio PixSeed avec navigation, présentation et accès au CV](docs/screenshots/accueil-desktop.png)

### Galerie des projets sur desktop

![Galerie des projets avec filtres multicatégories et cartes de présentation](docs/screenshots/galerie-projets-desktop.png)

## Fonctionnalités

- Navigation par sections et menus adaptés au mobile, à la tablette et au desktop.
- Présentation du profil et parcours ciblé ou complet, avec détails des expériences et formations.
- Projets en carrousel ou galerie filtrable, fiches détaillées, liens vers les dépôts et démonstrations disponibles.
- Galeries de captures, visionneuse et navigation clavier ou tactile.
- Compétences par domaine et informations sur les technologies utilisées.
- Formulaire avec validation côté client et serveur, champ piège antispam et envoi par e-mail.
- CV PDF téléchargeable et liens vers GitHub et LinkedIn.
- Animations tenant compte de la préférence de réduction des mouvements.

## Stack technique

| Domaine | Technologies |
| --- | --- |
| Interface | React 19, TypeScript |
| Styles | Sass / SCSS Modules, design tokens et mixins |
| Développement et build | Vite 8, npm |
| Carrousels | Embla Carousel |
| Icônes | Phosphor Icons, Simple Icons |
| Contact | Fonction serveur TypeScript, Nodemailer, SMTP Gmail |
| Qualité | ESLint, TypeScript, contrôles manuels et audits Lighthouse / W3C |
| Hébergement | Vercel : interface et route `/api/contact` |

Les versions sont définies dans `package.json` et verrouillées dans `package-lock.json`. Le portfolio ne nécessite pas de base de données.

## Installation et lancement

### Prérequis

Git, npm et Node.js 22.12 ou supérieur dans la branche 22. Cette base respecte les [prérequis de Vite](https://vite.dev/guide/).

Pour tester l'envoi du formulaire, prévoir aussi la CLI Vercel, un compte Vercel et un compte Gmail autorisant l'envoi SMTP avec un mot de passe d'application.

```bash
git clone https://github.com/pixseed/portfolio-cedric-kernec.git
cd portfolio-cedric-kernec
npm ci
npm run dev
```

Ouvrir l'adresse affichée dans le terminal, généralement `http://localhost:5173`.

**Vite seul ne sert pas la fonction `/api/contact`.** Pour tester l'envoi, utiliser l'environnement Vercel ci-dessous.

### Formulaire et API en local

La route `api/contact.ts` utilise `smtp.gmail.com`, sur le port 465 avec connexion chiffrée, et trois variables exclusivement côté serveur :

| Variable | Rôle |
| --- | --- |
| `SMTP_USER` | Adresse du compte Gmail expéditeur |
| `SMTP_PASSWORD` | Mot de passe d'application du compte Gmail |
| `CONTACT_TO` | Adresse destinataire |

Créer un fichier `.env.local` à la racine avec ses propres valeurs :

```dotenv
SMTP_USER=votre-compte@gmail.com
SMTP_PASSWORD=votre-mot-de-passe-application
CONTACT_TO=destinataire@example.com
```

Ce fichier est ignoré par Git. Ne pas préfixer ces variables par `VITE_` : elles ne doivent pas être exposées dans le navigateur. Les exemples ci-dessus ne sont pas des identifiants fonctionnels.

Installer la CLI si nécessaire, puis démarrer le projet :

```bash
npm install --global vercel
vercel login
vercel dev
```

Suivre les instructions pour associer le dossier à un projet Vercel. Ouvrir l'adresse affichée, généralement `http://localhost:3000`.

Si les variables locales ne sont pas transmises à la fonction, la procédure utilisée avec **Git Bash** pour ce projet est :

```bash
set -a
source .env.local
set +a
vercel dev
```

Cette syntaxe est destinée à Bash / Git Bash, pas à PowerShell. Autre possibilité : configurer les variables de l'environnement Development du projet Vercel, puis synchroniser ses paramètres avec `vercel pull`. Voir la [documentation des variables Vercel](https://vercel.com/docs/environment-variables) et de [vercel pull](https://vercel.com/docs/cli/pull).

## Commandes

| Commande | Utilisation |
| --- | --- |
| `npm ci` | Installer les dépendances à partir du fichier de verrouillage |
| `npm run dev` | Démarrer l'interface avec Vite |
| `npm run lint` | Exécuter ESLint |
| `npm run build` | Vérifier les projets TypeScript et générer l'interface dans `dist/` |
| `npm run preview` | Prévisualiser l'interface compilée, généralement sur le port 4173 |
| `vercel dev` | Tester l'interface et la fonction de contact en local |

`npm run preview` nécessite un build préalable. Il n'exécute pas la fonction de contact. Le dossier `dist/` seul ne contient pas l'API ni un serveur SMTP.

## Architecture

```text
api/                  Fonction serveur du formulaire de contact
shared/               Validation commune au client et au serveur
public/               CV, dossier projet, favicon et visuel de partage
src/
  assets/             Images et polices locales
  components/         Composants d'interface réutilisables
  data/               Parcours, projets, compétences, technologies et liens
  hooks/              Hooks React partagés
  layouts/            Header et Footer
  sections/           Sections de la page
  styles/             Styles globaux, tokens et mixins Sass
  types/              Types TypeScript partagés
  utils/              Fonctions utilitaires
  App.tsx             Assemblage de la page
  main.tsx            Point d'entrée React
```

Les données de contenu sont séparées des composants. Les styles propres aux composants et sections utilisent des SCSS Modules, complétés par les variables et mixins communs.

Les liens personnels et le chemin du CV sont centralisés dans `src/data/personalLinksData.ts`. Le CV se trouve dans `public/documents/cv-cedric-kernec.pdf`.

## Build et déploiement

Vercel sert l'interface et la fonction de contact sur la même origine. Un hébergement purement statique demanderait une solution séparée pour `/api/contact`.

1. Exécuter `npm run lint`, puis `npm run build`.
2. Importer le dépôt GitHub dans Vercel, ou utiliser le projet auquel il est déjà associé.
3. Vérifier les paramètres : framework **Vite**, build **`npm run build`**, sortie **`dist`**, version Node.js compatible.
4. Définir les trois variables SMTP pour les environnements concernés, notamment **Production**. Le fichier local ne configure pas automatiquement la production.
5. Déployer la révision souhaitée et contrôler le résultat du build. Après un changement des variables serveur, effectuer un nouveau déploiement.
6. Vérifier la version publique : [cedric-kernec.vercel.app](https://cedric-kernec.vercel.app/).

Les déploiements Git dépendent de la branche de production configurée dans Vercel. Voir le [guide officiel Vite sur Vercel](https://vercel.com/docs/frameworks/frontend/vite).

### Contrôles après déploiement

- Navigation par ancres et menus responsive.
- Carrousels, filtres, fiches projets et visionneuse.
- Navigation clavier, focus et mouvements réduits.
- Chargement des images, polices, favicon et visuel de partage.
- Téléchargement du CV et ouverture des liens externes.
- Validation du formulaire, envoi d'un message et réception effective.
- Absence d'erreurs inattendues dans la console et les requêtes réseau.

## Qualité et limites connues

La recette locale a inclus des essais responsive, clavier et mouvements réduits, ainsi que des audits HTML, CSS et Lighthouse. Les quatre états HTML contrôlés (accueil, galerie, fiche projet et visionneuse) n'ont remonté ni erreur ni avertissement dans le validateur W3C.

Le relevé Lighthouse Desktop communiqué pendant la recette atteint **99 en performance et 100 en accessibilité, bonnes pratiques et SEO**. Le relevé Mobile communiqué atteint **82/100/100/100** et précède les derniers ajustements de Navbar. Ces mesures locales sont indicatives. Elles ne constituent pas une mesure de la production ni un audit exhaustif d'accessibilité.

Le validateur CSS W3C a signalé **52 erreurs et 75 avertissements**. Les familles examinées concernent notamment des syntaxes CSS modernes et des extensions propriétaires. Aucune correction nécessaire n'a été identifiée dans les déclarations examinées. Ce résultat reste une réserve, et non une validation CSS sans erreur.

Le build signale également un bundle JavaScript supérieur à 500 kB après minification. La réduction du JavaScript initial et l'optimisation supplémentaire des images restent des pistes d'amélioration. Certaines démonstrations externes peuvent présenter un délai au premier accès lié au démarrage de leurs services.

## Auteur

**Cédric Kernec — PixSeed**

- [Portfolio](https://cedric-kernec.vercel.app/)
- [GitHub](https://github.com/pixseed)
- [LinkedIn](https://www.linkedin.com/in/cedric-kernec)
