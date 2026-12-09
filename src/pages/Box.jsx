import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import BoxBuilder from "../components/BoxBuilder.jsx";
import "../styles/pages.css";

export default function Box() {
  const { t } = useLang();
  usePageTitle(t.box.title);
  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{t.box.eyebrow}</span>
          <h1>{t.box.title}</h1>
          <p>{t.box.subtitle}</p>
        </header>
        <BoxBuilder />
      </div>
    </section>
  );
}
