import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";

const contacts = [
  {
    name: "Mian Shaayan Akbar",
    role: "Event Head",
    phoneLabel: "+92 309 9333096",
    phoneHref: "+923099333096",
    email: "shaayanakbar@gmail.com",
  },
  {
    name: "M Anas Salman",
    role: "Event Head",
    phoneLabel: "+92 317 0222290",
    phoneHref: "+923170222290",
    email: "muhammad.anas.salman@gmail.com",
  },
];

function SocialLink({ label, href, icon }) {
  const external = href.startsWith("https:");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="contact-link"
    >
      <FontAwesomeIcon icon={icon} className="text-xl" />
      {label}
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-[var(--site-background)] px-5 py-16 text-center sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="section-title" id="contact-heading">Contact</h2>
        <div className="my-12 grid gap-10 md:grid-cols-2">
          {contacts.map((contact) => (
            <article key={contact.email} className="min-w-0">
              <p className="mb-2 text-sm uppercase tracking-[.16em] text-[var(--site-link)]">
                {contact.role}
              </p>
              <h3 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
                {contact.name}
              </h3>
              <address className="flex flex-col items-center text-[clamp(.85rem,3.4vw,1rem)] not-italic">
                <a className="contact-link" href={`tel:${contact.phoneHref}`}>
                  <FontAwesomeIcon icon={faPhone} />
                  {contact.phoneLabel}
                </a>
                <a className="contact-link" href={`mailto:${contact.email}`}>
                  <FontAwesomeIcon icon={faEnvelope} />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{contact.email}</span>
                </a>
              </address>
            </article>
          ))}
        </div>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12602.049475408632!2d74.27454330050205!3d31.46684539008887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903e0fc887323%3A0xab96115d544c1796!2sLahore%20Grammar%20School%20for%20Boys%20(LGS%20JT)!5e1!3m2!1sen!2s!4v1725424124783!5m2!1sen!2s"
          width="100%"
          height="340"
          className="h-[clamp(16rem,40vh,26rem)]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lahore Grammar School Johar Town location"
        />
        <h3 className="mb-2 mt-7 text-lg font-semibold">Lahore Grammar School Johar Town</h3>
        <p className="mx-auto max-w-2xl text-[var(--site-text)]">
          364-E/1, M. A. Block E 1 Phase 1 Johar Town, Lahore, Punjab 54700
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-8 sm:gap-x-12">
          <SocialLink label="Instagram" href="https://www.instagram.com/jtinnoventions" icon={faInstagram} />
          <SocialLink label="Email" href="mailto:Jtinnoventions25@gmail.com" icon={faEnvelope} />
          <SocialLink label="Facebook" href="https://www.facebook.com/InnoventionsOfficial/" icon={faFacebook} />
        </div>
      </div>
    </section>
  );
}
