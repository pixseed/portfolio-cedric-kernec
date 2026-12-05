import {
  DownloadSimpleIcon,
  ArrowRightIcon,
  LinkedinLogoIcon,
  GithubLogoIcon,
} from "@phosphor-icons/react";

import ActionLink from "../../components/ActionLink/ActionLink";
import SocialLink from "../../components/SocialLink/SocialLink";

import { personalLinks } from "../../data/personalLinksData";
import { requestSectionNavigation } from "../../utils/requestSectionNavigation";

import avatar from "../../assets/images/mascot/hero-mascot.webp";
import avatarMobile from "../../assets/images/mascot/hero-mascot-mobile.webp";

import styles from "./hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={`${styles.hero} container`}>
        <div className={styles.content} data-intro-layer="hero-content">
          <div className={styles.presentation}>
            <h1 className={styles.identity}>
              <span className={styles.firstname}>Cédric</span>
              <span className={styles.lastname}>Kernec</span>
            </h1>
            <h2 className={styles.title}>Développeur Web & Web Mobile</h2>
            <p className={styles.description}>
              Je conçois des applications modernes et fonctionnelles, avec une
              attention particulière portée à l'expérience utilisateur et à la
              qualité du code.
            </p>
          </div>
          <div className={styles.cta}>
            <ActionLink
              label="Télécharger mon CV"
              href={personalLinks.cv.href}
              download={personalLinks.cv.download}
              icon={DownloadSimpleIcon}
            />
            <ActionLink
              label="Me contacter"
              href="#contact"
              onClick={() => requestSectionNavigation("contact")}
              variant="secondary"
              icon={ArrowRightIcon}
              iconPosition="right"
            />
          </div>
          <div className={styles.socialMedia}>
            <SocialLink
              href={personalLinks.linkedin}
              ariaLabel="LinkedIn"
              icon={LinkedinLogoIcon}
            />
            <SocialLink
              href={personalLinks.github}
              ariaLabel="GitHub"
              icon={GithubLogoIcon}
            />
          </div>
        </div>

        <div className={styles.avatar} data-intro-layer="hero-avatar">
          <img
            src={avatar}
            srcSet={`${avatarMobile} 900w, ${avatar} 1536w`}
            sizes="(min-width: 1024px) 960px, (min-width: 560px) 624px, min(546px, 130vw)"
            alt=""
            width={1536}
            height={1024}
            fetchPriority="high"
          />

          <figure className={styles.codePanel}>
            <figcaption className={styles.codePanelTitle}>
              developer.ts
            </figcaption>
            <pre className={styles.codePanelContent}>
              <code>
                <span className={styles.codeKeyword}>const</span>
                {" developer = {\n"}
                {"  name: "}
                <span className={styles.codeString}>"Cédric Kernec"</span>
                {",\n  focus: ["}
                <span className={styles.codeString}>"Front-end"</span>
                {", "}
                <span className={styles.codeString}>"Back-end"</span>
                {"],\n  approach: "}
                <span className={styles.codeString}>
                  "Comprendre, concevoir, développer"
                </span>
                {",\n  openToWork: "}
                <span className={styles.codeBoolean}>true</span>
                {",\n};"}
              </code>
            </pre>
          </figure>
        </div>
      </div>
    </section>
  );
}
