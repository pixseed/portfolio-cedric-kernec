import { useState, useRef, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import Lightbox from "../../../../components/Lightbox/Lightbox";
import { useEmblaSelectedIndex } from "../../../../hooks/useEmblaSelectedIndex";

import ImageWithFallback from "../../../../components/ImageWithFallback/ImageWithFallback";

import type { Project } from "../../../../types/projects";

import styles from "./projectImageGallery.module.scss";

type ProjectImageGalleryProps = {
  project: Project;
};

export default function ProjectImageGallery({
  project,
}: ProjectImageGalleryProps) {
  // ===============================================================
  // States
  // ===============================================================

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // ===============================================================
  // Refs
  // ===============================================================

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    breakpoints: {
      // Supprime l'animation de navigation lorsque les mouvements sont réduits.
      "(prefers-reduced-motion: reduce)": {
        duration: 0,
      },
    },
  });

  const activeIndex = useEmblaSelectedIndex(emblaApi);
  const activeImageButtonRef = useRef<HTMLButtonElement>(null);

  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const activeThumbnailRef = useRef<HTMLButtonElement>(null);

  // ===============================================================
  // Derived Data
  // ===============================================================

  const images = [project.illustration, ...(project.images ?? [])];

  function handleCloseLightbox() {
    setIsLightboxOpen(false);

    requestAnimationFrame(() => {
      activeImageButtonRef.current?.focus({ preventScroll: true });
    });
  }

  // ===============================================================
  // Effects
  // ===============================================================

  useEffect(() => {
    const container = thumbnailsRef.current;
    const thumbnail = activeThumbnailRef.current;

    if (!container || !thumbnail) return;

    const containerRect = container.getBoundingClientRect();
    const thumbnailRect = thumbnail.getBoundingClientRect();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    container.scrollTo({
      left:
        container.scrollLeft +
        thumbnailRect.left -
        containerRect.left -
        container.clientLeft +
        thumbnailRect.width / 2 -
        container.clientWidth / 2,
      top:
        container.scrollTop +
        thumbnailRect.top -
        containerRect.top -
        container.clientTop +
        thumbnailRect.height / 2 -
        container.clientHeight / 2,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }, [activeIndex])

  // ===============================================================
  // Return
  // ===============================================================

  return (
    <>
      <div
        data-swipe-ignore
        className={`${styles.imageGallery} ${images.length > 1 ? styles.withThumbnails : ""}`}
      >
        <div className={styles.carouselMain}>
          {/* Image principale */}
          <div className={styles.carouselViewport} ref={emblaRef}>
            <div className={styles.carouselContainer}>
              {images.map((image, index) => (
                <div
                  className={styles.carouselSlide}
                  key={`${image.src}-${index}`}
                >
                  <button
                    ref={index === activeIndex ? activeImageButtonRef : null}
                    type="button"
                    className={styles.imageButton}
                    tabIndex={index === activeIndex ? 0 : -1}
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label={`Agrandir l'image ${index + 1} du projet ${project.title}`}
                  >
                    <ImageWithFallback
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      draggable={false}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {images.length > 1 && (
            <div className={styles.carouselNavigation}>
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Image précédente"
              >
                <CaretLeftIcon aria-hidden="true" />
              </button>

              <span aria-live="polite" aria-atomic="true">
                {activeIndex + 1} / {images.length}
              </span>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Image suivante"
              >
                <CaretRightIcon aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Vignettes */}
        {images.length > 1 && (
          <div ref={thumbnailsRef} className={styles.thumbnails}>
            {images.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                ref={index === activeIndex ? activeThumbnailRef : null}
                type="button"
                className={`${styles.thumbnail} ${
                  index === activeIndex ? styles.active : ""
                }`}
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Afficher l'image ${index + 1} sur ${images.length}`}
                aria-pressed={index === activeIndex}
              >
                <ImageWithFallback
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  draggable={false}
                />
              </button>
            ))}
          </div>
        )}
      </div>
      <Lightbox
        images={images}
        activeIndex={activeIndex}
        isOpen={isLightboxOpen}
        title={`Galerie d'images du projet ${project.title}`}
        onClose={handleCloseLightbox}
        onNavigate={(index) => emblaApi?.scrollTo(index, true)}
      />
    </>
  );
}
