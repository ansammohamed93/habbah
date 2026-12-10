import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

export default function Visit() {
  const { t } = useLang();
  usePageTitle(t.visit.title);
  const c = t.contact;
  const f = t.visit.form;
  const waHref = "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(f.whatsappIntro);

  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{t.visit.eyebrow}</span>
          <h1>{t.visit.title}</h1>
          <p>{t.visit.subtitle}</p>
        </header>

        <div className="visit-grid">
          <div className="visit-cards">
            <article className="visit-card">
              <span className="visit-card__icon"><Icon name="pin" size={20} /></span>
              <h3>{c.addressTitle}</h3>
              <p>{site.address}</p>
              <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(site.mapQuery)} target="_blank" rel="noopener noreferrer">
                {c.mapCta}
              </a>
            </article>
            <article className="visit-card">
              <span className="visit-card__icon"><Icon name="phone" size={20} /></span>
              <h3>{c.phoneTitle}</h3>
              <div className="visit-icons">
                <a className="visit-icon" href={site.phoneHref} aria-label={t.common.call}>
                  <Icon name="phone" size={18} />
                </a>
                <a className="visit-icon" href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsapp}>
                  <Icon name="chat" size={18} />
                </a>
                <a className="visit-icon" href={"mailto:" + site.email} aria-label={site.email}>
                  <Icon name="mail" size={18} />
                </a>
              </div>
            </article>
            <article className="visit-card">
              <span className="visit-card__icon"><Icon name="clock" size={20} /></span>
              <h3>{c.hoursTitle}</h3>
              <ul className="visit-hours">
                {c.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <strong dir="auto">{h.time}</strong>
                  </li>
                ))}
              </ul>
            </article>
            <article className="visit-card">
              <span className="visit-card__icon"><Icon name="box" size={20} /></span>
              <h3>{t.box.eyebrow}</h3>
              <p>{c.deliveryNote}</p>
            </article>
          </div>

          <div className="inquiry">
            <h2>{t.common.reserve}</h2>
            <p className="inquiry__sub">{f.ctaNote}</p>
            <a className="btn btn--primary inquiry__cta" href={waHref} target="_blank" rel="noopener noreferrer">
              {f.cta}
            </a>

            <aside className="inquiry__aside">
              <h3>{t.visit.asideTitle}</h3>
              <p>{t.visit.asideText}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
