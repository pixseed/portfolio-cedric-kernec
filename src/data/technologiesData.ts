import {
  siBootstrap,
  siComposer,
  siCss,
  siDotenv,
  siEslint,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGooglesheets,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMarkdown,
  siMongodb,
  siMongoose,
  siMysql,
  siNetlify,
  siNodedotjs,
  siNpm,
  siNotion,
  siOpenapiinitiative,
  siPhp,
  siPostman,
  siPrettier,
  siRailway,
  siReact,
  siReactrouter,
  siRender,
  siSage,
  siSass,
  siSequelize,
  siSwagger,
  siTypescript,
  siVite,
} from "simple-icons";

import type { Technology } from "../types/technology";

/**
 * Référentiel des technologies utilisées dans le portfolio.
 *
 * Centralise leurs informations pour les partager entre les sections
 * Compétences, Projets et Parcours, sans dupliquer leurs configurations.
 *
 * satisfies vérifie que chaque entrée respecte le type Technology,
 * tout en conservant les clés précises de l'objet pour permettre
 * leur accès direct et détecter les références inexistantes.
 */
export const technologies = {
  access: {
    name: "Microsoft Access",
    iconLabel: "A",
    color: "A4373A",
    href: "https://www.microsoft.com/fr-fr/microsoft-365/access",
  },

  bootstrap: {
    name: "Bootstrap",
    icon: siBootstrap,
    href: "https://getbootstrap.com/",
  },

  bukiRouter: {
    name: "Buki Router",
    iconLabel: "BR",
    href: "https://github.com/izniburak/php-router",
  },

  canva: {
    name: "Canva",
    href: "https://www.canva.com/",
  },

  composer: {
    name: "Composer",
    icon: siComposer,
    displayColor: "9C7353",
    href: "https://getcomposer.org/",
  },

  css: {
    name: "CSS",
    icon: siCss,
    displayColor: "8F6AB5",
    href: "https://developer.mozilla.org/fr/docs/Web/CSS",
  },

  dotenv: {
    name: "Dotenv",
    icon: siDotenv,
    href: "https://github.com/vlucas/phpdotenv",
  },

  esLint: {
    name: "ESLint",
    icon: siEslint,
    displayColor: "7D6BD4",
    href: "https://eslint.org/",
  },

  express: {
    name: "Express",
    icon: siExpress,
    displayColor: "F1F1F4",
    href: "https://expressjs.com/",
  },

  figma: {
    name: "Figma",
    icon: siFigma,
    href: "https://www.figma.com/",
  },

  git: {
    name: "Git",
    icon: siGit,
    href: "https://git-scm.com/",
  },

  github: {
    name: "GitHub",
    icon: siGithub,
    displayColor: "F1F1F4",
    href: "https://github.com/",
  },

  githubApi: {
    name: "GitHub API",
    icon: siGithub,
    displayColor: "F1F1F4",
    href: "https://docs.github.com/en/rest",
  },

  googleSheets: {
    name: "Google Sheets",
    icon: siGooglesheets,
    href: "https://sheets.google.com/",
  },

  html: {
    name: "HTML",
    icon: siHtml5,
    href: "https://developer.mozilla.org/fr/docs/Web/HTML",
  },

  illustrator: {
    name: "Adobe Illustrator",
    iconLabel: "Ai",
    color: "FF9A00",
    href: "https://www.adobe.com/fr/products/illustrator",
  },

  inDesign: {
    name: "Adobe InDesign",
    iconLabel: "Id",
    color: "FF3366",
    href: "https://www.adobe.com/fr/products/indesign",
  },

  javascript: {
    name: "JavaScript",
    icon: siJavascript,
    href: "https://developer.mozilla.org/fr/docs/Web/JavaScript",
  },

  jwt: {
    name: "JWT",
    icon: siJsonwebtokens,
    displayColor: "F1F1F4",
    href: "https://www.jwt.io/",
  },

  markdown: {
    name: "Markdown",
    icon: siMarkdown,
    displayColor: "F1F1F4",
    href: "https://markdown.org/",
  },

  mongoDb: {
    name: "MongoDB",
    icon: siMongodb,
    href: "https://www.mongodb.com/",
  },

  mongoose: {
    name: "Mongoose",
    icon: siMongoose,
    displayColor: "B66363",
    href: "https://mongoosejs.com/",
  },

  mySql: {
    name: "MySQL",
    icon: siMysql,
    displayColor: "66ADE7",
    href: "https://www.mysql.com/",
  },

  netlify: {
    name: "Netlify",
    icon: siNetlify,
    href: "https://www.netlify.com/",
  },

  nodeJs: {
    name: "Node.js",
    icon: siNodedotjs,
    href: "https://nodejs.org/",
  },

  notion: {
    name: "Notion",
    icon: siNotion,
    displayColor: "F1F1F4",
    href: "https://www.notion.so/",
  },

  npm: {
    name: "npm",
    icon: siNpm,
    href: "https://www.npmjs.com/",
  },

  openApi: {
    name: "OpenAPI",
    icon: siOpenapiinitiative,
    href: "https://www.openapis.org/",
  },

  photoshop: {
    name: "Adobe Photoshop",
    iconLabel: "Ps",
    color: "31A8FF",
    href: "https://www.adobe.com/fr/products/photoshop",
  },

  php: {
    name: "PHP",
    icon: siPhp,
    href: "https://www.php.net/",
  },

  phpDocumentor: {
    name: "phpDocumentor",
    iconLabel: "PD",
    href: "https://www.phpdoc.org/",
  },

  phpStan: {
    name: "PHPStan",
    iconLabel: "STAN",
    href: "https://phpstan.org/",
  },

  phpUnit: {
    name: "PHPUnit",
    iconLabel: "UNIT",
    href: "https://phpunit.de/",
  },

  postman: {
    name: "Postman",
    icon: siPostman,
    href: "https://www.postman.com/",
  },

  premierePro: {
    name: "Adobe Premiere Pro",
    iconLabel: "Pr",
    color: "9999FF",
    href: "https://www.adobe.com/fr/products/premiere.html",
  },

  prettier: {
    name: "Prettier",
    icon: siPrettier,
    href: "https://prettier.io/",
  },

  railway: {
    name: "Railway",
    icon: siRailway,
    displayColor: "F1F1F4",
    href: "https://railway.com/",
  },

  react: {
    name: "React",
    icon: siReact,
    href: "https://react.dev/",
  },

  reactRouter: {
    name: "React Router",
    icon: siReactrouter,
    href: "https://reactrouter.com/",
  },

  render: {
    name: "Render",
    icon: siRender,
    displayColor: "F1F1F4",
    href: "https://render.com/",
  },

  sage: {
    name: "Sage",
    icon: siSage,
    href: "https://www.sage.com/fr-fr/",
  },

  sass: {
    name: "Sass",
    icon: siSass,
    href: "https://sass-lang.com/",
  },

  sequelize: {
    name: "Sequelize",
    icon: siSequelize,
    href: "https://sequelize.org/",
  },

  sql: {
    name: "SQL",
    href: "https://developer.mozilla.org/fr/docs/Glossary/SQL",
  },

  swagger: {
    name: "Swagger",
    icon: siSwagger,
    href: "https://swagger.io/",
  },

  typescript: {
    name: "TypeScript",
    icon: siTypescript,
    href: "https://www.typescriptlang.org/",
  },

  vite: {
    name: "Vite",
    icon: siVite,
    href: "https://vite.dev/",
  },
} satisfies Record<string, Technology>;
