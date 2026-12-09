import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { items, findItem } from "../content/items.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { money } from "../lib/money.js";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

export default function Item() {
  const { slug } = useParams();
  const { t, isAr } = useLang();
  const item = findItem(slug);
  usePageTitle(item ? (isAr ? item.nameAr : item.nameEn) : t.menu.title);

  if (!item) {
    return (
      <section className="page">
        <div className="container page__head">
          <h1>{isAr ? "الصنف ده مش على الكاونتر" : "That item is not on the counter"}</h1>
          <Link to="/menu" className="btn btn--primary">{t.nav.menu}</Link>
        </div>
      </section>
    );
  }

  const group = t.menu.groups.find((g) => g.id === item.group);
  const name = isAr ? item.nameAr : item.nameEn;
  const related = items.filter((i) => i.group === item.group && i.slug !== item.slug).slice(0, 4);

  return (
    <section className="page item-page">
      <div className="container">
        <Link to="/menu" className="back-link"><Icon name="arrow" size={16} /> {t.nav.menu}</Link>

        <div className="item-page__grid">
          <div className="item-page__mark">
            <Icon name={item.icon} size={64} stroke={1.1} />
          </div>
          <div className="item-page__body">
            <span className="eyebrow">{group.title}</span>
            <h1>{name}</h1>
            <p className="item-page__price"><span dir="ltr">{money(item.price)}</span> <i>{t.common.currency}</i></p>
            <p className="item-page__desc">{isAr ? item.detailAr : item.detailEn}</p>
            <p className="item-page__meta">{isAr ? item.descAr : item.descEn}</p>
            <div className="item-page__actions">
              <Link to="/box" className="btn btn--primary">{t.box.cta}</Link>
              <a
                className="btn btn--ghost"
                href={"https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.common.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <h2 className="section__title">{group.title}</h2>
        <ul className="menu-rows">
          {related.map((it) => (
            <li key={it.slug}>
              <Link to={"/menu/" + it.slug} className="menu-row">
                <span className="menu-row__icon"><Icon name={it.icon} size={20} /></span>
                <span className="menu-row__text">
                  <strong>{isAr ? it.nameAr : it.nameEn}</strong>
                  <small>{isAr ? it.descAr : it.descEn}</small>
                </span>
                <span className="menu-row__price" dir="ltr">{money(it.price)} <i>{t.common.currency}</i></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
