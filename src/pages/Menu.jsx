import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { items, groups } from "../content/items.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { money } from "../lib/money.js";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

export default function Menu() {
  const { t, isAr } = useLang();
  usePageTitle(t.menu.title);
  const name = (i) => (isAr ? i.nameAr : i.nameEn);
  const desc = (i) => (isAr ? i.descAr : i.descEn);

  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{t.menu.eyebrow}</span>
          <h1>{t.menu.title}</h1>
          <p>{t.menu.subtitle}</p>
        </header>

        {groups.map((g) => {
          const group = t.menu.groups.find((x) => x.id === g);
          const list = items.filter((i) => i.group === g);
          return (
            <section className="menu-group" key={g}>
              <header className="menu-group__head">
                <span className="menu-group__icon"><Icon name={group.icon} size={20} /></span>
                <h2>{group.title}</h2>
                <p>{group.caption}</p>
              </header>
              <ul className="menu-rows">
                {list.map((it) => (
                  <li key={it.slug}>
                    <Link to={"/menu/" + it.slug} className="menu-row">
                      <span className="menu-row__icon"><Icon name={it.icon} size={20} /></span>
                      <span className="menu-row__text">
                        <strong>{name(it)}</strong>
                        <small>{desc(it)}</small>
                      </span>
                      <span className="menu-row__price" dir="ltr">{money(it.price)} <i>{t.common.currency}</i></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="math-note">{t.menu.note}</p>
      </div>
    </section>
  );
}
