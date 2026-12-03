import {
  EnvelopeIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";

import ActionLink from "../../components/ActionLink/ActionLink";
import ContactForm from "./ContactForm/ContactForm";

import { personalLinks } from "../../data/personalLinksData";

import mascot from "../../assets/images/mascot/contact-mascot.webp";

import styles from "./contact.module.scss";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container section-content">
        <h2 className="visually-hidden">Contact</h2>
        <div className={styles.content}>
          <div className={styles.introduction}>
            <img
              className={styles.mascot}
              src={mascot}
              alt=""
              width={1312}
              height={1199}
              loading="lazy"
              draggable={false}
            />
            <h3 className={styles.title}>
              Échangeons sur une{" "}
              <span className="gradient-text">opportunité</span>
            </h3>

            <p>
              Vous recrutez dans le développement web ? Je serais ravi
              d'échanger sur mon parcours, mes compétences et les besoins de
              votre équipe.
            </p>

            <ul className={styles.contactLinks}>
              <li>
                <ActionLink
                  label="Par e-mail"
                  href={personalLinks.email}
                  icon={EnvelopeIcon}
                  appearance="text"
                  variant="neutral"
                />
              </li>
              <li>
                <ActionLink
                  label="LinkedIn"
                  href={personalLinks.linkedin}
                  icon={LinkedinLogoIcon}
                  appearance="text"
                  variant="neutral"
                  external
                />
              </li>
              <li>
                <ActionLink
                  label="GitHub"
                  href={personalLinks.github}
                  icon={GithubLogoIcon}
                  appearance="text"
                  variant="neutral"
                  external
                />
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
