import { ArrowsOutSimpleIcon } from "@phosphor-icons/react";

import ActionButton from "../../../components/ActionButton/ActionButton";
import TechnologyList from "../../../components/TechnologyList/TechnologyList";
import ImageWithFallback from "../../../components/ImageWithFallback/ImageWithFallback";

import useScrollEdges from "../../../hooks/useScrollEdges";

import type { Project } from "../../../types/projects";

import styles from "./projectCard.module.scss";

type BaseProjectCardProps = {
  project: Project;
  onOpen: () => void;
};

type ProjectCardProps = BaseProjectCardProps &
  (
    | {
        variant?: "carousel";
        isActive: boolean;
        onSelect: () => void;
      }
    | {
        variant: "gallery";
        isActive?: never;
        onSelect?: never;
      }
  );

export default function ProjectCard(props: ProjectCardProps) {
  // ===============================================================
  // Derived data
  // ===============================================================
  const { project, onOpen } = props;
  const isCarousel = props.variant !== "gallery";
  const isActive = isCarousel ? props.isActive : false;

  const {
    scrollRef: introductionRef,
    canScrollStart: canScrollTop,
    canScrollEnd: canScrollBottom,
  } = useScrollEdges<HTMLParagraphElement>("vertical", {
    enabled: isCarousel,
  });

  // ===============================================================
  // Handlers
  // ===============================================================

  function handleCardClick() {
    if (props.variant === "gallery") {
      onOpen();
      return;
    }

    if (!props.isActive) {
      props.onSelect();
    }
  }

  // ===============================================================
  // Return
  // ===============================================================

  return (
    <article
      data-project-id={props.variant === "gallery" ? project.id : undefined}
      className={`${styles.projectCard} ${isCarousel ? styles.carousel : styles.gallery}`}
      onClick={handleCardClick}
    >
      <div
        className={`${styles.projectCardInner} ${isActive ? styles.active : ""}`}
        style={isCarousel ? { anchorName: `--card-${project.id}` } : undefined}
      >
        <div className={styles.projectIllustration}>
          <ImageWithFallback
            src={project.illustration.src}
            alt={project.illustration.alt}
            width={project.illustration.width}
            height={project.illustration.height}
            loading="lazy"
          />
        </div>

        <div className={styles.projectContent}>
          <span className={styles.projectCategory}>
            {project.categoryLabel}
          </span>
          <h3>{project.title}</h3>
          <div
            className={`
            ${styles.projectIntroductionWrapper}
            ${isCarousel && canScrollTop ? styles.showTopFade : ""}
            ${isCarousel && canScrollBottom ? styles.showBottomFade : ""}
          `}
          >
            <p ref={introductionRef} className={styles.projectIntroduction}>
              {project.introduction}
            </p>
          </div>

          {isCarousel && (
            <TechnologyList
              instanceId={project.id}
              technologies={project.technologies}
              featuredTechnologies={project.featuredTechnologies}
              isActive={isActive}
              popoverAnchor={`--card-${project.id}`}
            />
          )}

          <div className={styles.projectAction} data-project-action>
            <ActionButton
              label="En savoir plus"
              ariaLabel={`En savoir plus sur ${project.title}`}
              rightIcon={ArrowsOutSimpleIcon}
              variant={!isCarousel || isActive ? "filled" : "muted"}
              onClick={(event) => {
                event.stopPropagation();
                onOpen();
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}