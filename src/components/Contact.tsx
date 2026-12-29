import { site } from "@/content/site";
import type { Content } from "@/content/types";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";

const profileClass = "link inline-block py-2 font-semibold";

export function Contact({ contact }: { contact: Content["contact"] }) {
  return (
    <Section id="contact" heading={contact.heading} surface="deep">
      <div className="grid gap-x-[clamp(40px,7vw,112px)] gap-y-12 wide:grid-cols-2">
        <div>
          <p className="text-[clamp(20px,2vw,25px)]/[1.45] text-pretty">{contact.lead}</p>
          <p className="mt-7">
            <a
              href={`mailto:${site.email}`}
              className="link inline-block text-[clamp(22px,2.6vw,32px)] font-bold wrap-anywhere"
            >
              {site.email}
            </a>
          </p>
          <p className="mt-3">
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="link inline-block text-[clamp(20px,2vw,25px)] font-bold tabular-nums"
            >
              {site.phone}
            </a>
          </p>
          <p className="mt-5 flex gap-7">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={profileClass}>
              GitHub
            </a>
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={profileClass}>
                LinkedIn
              </a>
            )}
          </p>
        </div>

        <ContactForm copy={contact.form} email={site.email} />
      </div>
    </Section>
  );
}
