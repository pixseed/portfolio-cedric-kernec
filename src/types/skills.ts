import type { Icon } from "@phosphor-icons/react";

import type { Technology } from "./technology";
import type { Accent } from "./ui";

export type SkillCard = {
  icon: Icon;
  title: string;
  description: string;
  accent: Accent;
};

export type SkillDomainId =
  | "frontend"
  | "backend"
  | "database"
  | "design"
  | "tools"
  | "deployment";

export type SkillDomain = {
  id: SkillDomainId;
  illustration: string;
  icon: Icon;
  title: string;

  /** Libellé introductif affiché au-dessus du titre du domaine. */
  label: string;

  description: string;
  technologies: Technology[];
  cards: SkillCard[];
};