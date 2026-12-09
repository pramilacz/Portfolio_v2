import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { SITE_META, SOCIAL_LINKS } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const channels = [
    {
      label: "Email",
      value: SITE_META.email,
      href: `mailto:${SITE_META.email}`,
      external: false,
    },
    ...SOCIAL_LINKS.filter((s) => s.label !== "Email").map((s) => ({
      label: s.label,
      value: s.handle,
      href: s.href,
      external: true,
    })),
    {
      label: "Phone",
      value: SITE_META.phone,
      href: SITE_META.phoneHref,
      external: false,
    },
    {
      label: "Location",
      value: SITE_META.location,
      href: null,
      external: false,
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal className="contact-banner">
          <div className="contact-banner__grid">
            <div>
              <span className="contact-banner__eyebrow">Get in touch</span>
              <h2 className="contact-banner__heading">
                Have a project or opportunity? Let&apos;s connect<span className="accent-dot">.</span>
              </h2>
              <p className="contact-banner__sub">
                Always glad to talk software engineering, full-stack web development, or collaborative opportunities.
              </p>

              <div className="contact-banner__actions">
                <a href={`mailto:${SITE_META.email}`} className="pill-btn pill-btn--cyan">
                  <span>Send an email</span>
                  <span className="pill-btn__circle" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </a>

                <button
                  type="button"
                  className="contact-banner__copy-btn"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Email copied" : "Copy email"}</span>
                </button>
              </div>
            </div>

            <div className="contact-banner__channels">
              {channels.map((channel) =>
                channel.href ? (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noreferrer" : undefined}
                    className="contact-banner__channel"
                  >
                    <div>
                      <span className="contact-banner__channel-label">{channel.label}</span>
                      <span className="contact-banner__channel-value">{channel.value}</span>
                    </div>
                    <ArrowUpRight size={17} className="contact-banner__arrow" aria-hidden="true" />
                  </a>
                ) : (
                  <div key={channel.label} className="contact-banner__channel">
                    <div>
                      <span className="contact-banner__channel-label">{channel.label}</span>
                      <span className="contact-banner__channel-value">{channel.value}</span>
                    </div>
                    <MapPin size={16} className="contact-banner__arrow" aria-hidden="true" />
                  </div>
                )
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
