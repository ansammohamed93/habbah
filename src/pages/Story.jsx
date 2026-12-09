import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

export default function Story() {
  const { t } = useLang();
  usePageTitle(t.story.title);
  const s = t.story;

  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{s.title}</h1>
        </header>

        <div className="story-body">
          <p className="story-body__lead">{s.text}</p>
          <blockquote className="story-quote">
            {s.quote}
            <cite>{s.quoteBy}</cite>
          </blockquote>
        </div>

        <ul className="feature-list feature-list--wide">
          {s.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 50}>
              <li>
                <span className="feature-list__icon"><Icon name={f.icon} size={20} /></span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <h2 className="section__title">{s.statsTitle}</h2>
        <div className="band__inner band__inner--plain">
          {s.stats.map((x) => (
            <div className="band__item" key={x.label}>
              <strong dir="ltr">{x.value}</strong>
              <span>{x.label}</span>
            </div>
          ))}
        </div>

        <h2 className="section__title">{t.team.title}</h2>
        <ul className="team">
          {t.team.items.map((p) => (
            <li className="person" key={p.name}>
              <span className="person__initials">{p.initials}</span>
              <strong>{p.name}</strong>
              <small>{p.role}</small>
              <p>{p.bio}</p>
              <span className="person__since">{t.team.sinceLabel} {p.since}</span>
              <span className="person__tags">{p.tags.join(" · ")}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
