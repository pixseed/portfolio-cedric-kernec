import { ArrowSquareOutIcon, type Icon } from "@phosphor-icons/react";

import styles from "./actionLink.module.scss";

type ActionLinkProps = {
  label: string;
  href: string;
  /** Rôle visuel du lien : secondary désigne une action secondaire, pas la couleur de marque. */
  variant?: "primary" | "secondary" | "neutral";
  icon?: Icon;
  iconPosition?: "left" | "right";
  download?: string;
  external?: boolean;
  showExternalIcon?: boolean;
  appearance?: "button" | "text";
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export default function ActionLink({
  label,
  href,
  variant = "primary",
  icon: Icon,
  iconPosition = "left",
  download,
  external = false,
  showExternalIcon = false,
  appearance = "button",
  onClick,
}: ActionLinkProps) {
  return (
    <a
      href={href}
      download={download}
      className={`${styles.actionLink} ${styles[variant]} ${appearance === "text" ? styles.text : ""}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      {iconPosition === "left" && Icon && <Icon aria-hidden="true" />}
      {label}
      {iconPosition === "right" && Icon && <Icon aria-hidden="true" />}
      {showExternalIcon && external && (
        <ArrowSquareOutIcon
          className={styles.externalIcon}
          aria-hidden="true"
        />
      )}
      {external && (
        <span className="visually-hidden">(ouvre dans un nouvel onglet)</span>
      )}
    </a>
  );
}
