import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { items, groups } from "../content/items.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { money } from "../lib/money.js";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import Cup from "../components/Cup.jsx";
import { roasts } from "../content/roasts.js";
import "../styles/home.css";

export default function Home() {
  const { t, isAr } = useLang();
  usePageTitle(null);
  const [roastId, setRoastId] = useState("mid");
  const roastCopy = roasts[isAr ? "ar" : "en"];
  const roast = roastCopy.items.find((r) => r.id === roastId);
  const h = t.hero;
  const name = (i) => (isAr ? i.nameAr : i.nameEn);
  const desc = (i) => (isAr ? i.descAr : i.descEn);

  return (
    <>
      <section
        className="hero"
        style={{
          "--hero-field": roast.field,
          "--hero-crema-1": roast.crema1,
          "--hero-brew": roast.brew,
          "--hero-crema-2": roast.crema2,
          "--hero-glow": roast.glow,
          "--hero-accent": roast.accent,
        }}
      >
        <div className="hero__copy">
          <p className="hero__eyebrow">{h.badge}</p>
          <h1>
            {h.title}
            <em>{h.titleAccent}</em>
          </h1>
          <p className="hero__text">{h.text}</p>
          <div className="hero__actions">
            <Link to="/box" className="hero__cta">{h.primaryCta}</Link>
            <a
              className="hero__link"
              href={"https://wa.me/" + site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {h.secondaryCta}
            </a>
          </div>
          <div className="hero__roast">
            <span>{roastCopy.label}</span>
            <span className="rule" />
            {roastCopy.items.map((it) => (
              <button
                key={it.id}
                type="button"
                aria-pressed={roastId === it.id}
                onClick={() => setRoastId(it.id)}
              >
                <i style={{ background: it.crema1 }} />
                {it.name}
              </button>
            ))}
          </div>
        </div>
        <div className="hero__art">
          <Cup label={h.imageAlt} fill={roast.fill} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.menu.eyebrow}</span>
              <h2>{t.menu.title}</h2>
              <p>{t.menu.subtitle}</p>
            </header>
          </Reveal>
          <div className="groups">
            {groups.map((g, gi) => {
              const group = t.menu.groups.find((x) => x.id === g);
              const list = items.filter((i) => i.group === g);
              return (
                <Reveal key={g} delay={gi * 60}>
                  <div className="group">
                    <header className="group__head">
                      <span className="group__icon"><Icon name={group.icon} size={20} /></span>
                      <div>
                        <h3>{group.title}</h3>
                        <p>{group.caption}</p>
                      </div>
                    </header>
                    <ul className="group__items">
                      {list.map((it) => (
                        <li key={it.slug}>
                          <Link to={"/menu/" + it.slug}>
                            <span>
                              <strong>{name(it)}</strong>
                              <small>{desc(it)}</small>
                            </span>
                            <b dir="ltr">{money(it.price)}</b>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="section__note">{t.menu.note}</p>
          <p className="section__link"><Link to="/menu">{t.nav.menu} ←</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container box-teaser">
          <div>
            <span className="eyebrow">{t.box.eyebrow}</span>
            <h2>{t.box.title}</h2>
            <p>{t.box.subtitle}</p>
            <Link to="/box" className="btn btn--primary">{t.common.order}</Link>
          </div>
          <ul className="box-teaser__list">
            {t.box.items.slice(0, 4).map((it) => (
              <li key={it.id}>
                <span className="box-teaser__icon"><Icon name={it.icon} size={20} /></span>
                <span>
                  <strong>{it.name}</strong>
                  <small>{it.note}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container story-split">
          <div>
            <span className="eyebrow">{t.story.eyebrow}</span>
            <h2>{t.story.title}</h2>
            <p>{t.story.text}</p>
            <blockquote className="story-quote">
              {t.story.quote}
              <cite>{t.story.quoteBy}</cite>
            </blockquote>
          </div>
          <ul className="feature-list">
            {t.story.features.map((f) => (
              <li key={f.title}>
                <span className="feature-list__icon"><Icon name={f.icon} size={20} /></span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.team.eyebrow}</span>
              <h2>{t.team.title}</h2>
              <p>{t.team.subtitle}</p>
            </header>
          </Reveal>
          <ul className="team">
            {t.team.items.map((p) => (
              <li className="person" key={p.name}>
                <span className="person__initials">{p.initials}</span>
                <strong>{p.name}</strong>
                <small>{p.role}</small>
                <p>{p.bio}</p>
                <span className="person__since">{t.team.sinceLabel} {p.since}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.reviews.eyebrow}</span>
              <h2>{t.reviews.title}</h2>
              <p>{t.reviews.ratingText}</p>
            </header>
          </Reveal>
          <div className="quotes">
            {t.reviews.items.map((q, i) => (
              <Reveal key={q.name} delay={i * 50}>
                <figure className="quote">
                  <blockquote>{q.quote}</blockquote>
                  <figcaption>
                    <span className="quote__initials">{q.initials}</span>
                    <span>
                      <strong>{q.name}</strong>
                      <small>{q.tag}</small>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>{t.visit.title}</h2>
            <p>{t.visit.subtitle}</p>
          </div>
          <Link to="/visit" className="btn btn--primary">{t.common.reserve}</Link>
        </div>
      </section>
    </>
  );
}
