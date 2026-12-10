import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import Icon from "./Icons.jsx";
import "../styles/footer.css";

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <span className="footer__brand">{t.common.shopName}</span>
            <p>{f.about}</p>
          </div>

          <div className="footer__col">
            <h3>{f.linksTitle}</h3>
            <ul>
              <li><Link to="/menu">{t.nav.menu}</Link></li>
              <li><Link to="/box">{t.nav.box}</Link></li>
              <li><Link to="/story">{t.nav.story}</Link></li>
              <li><Link to="/visit">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.contactTitle}</h3>
            <ul>
              <li><span>{site.address}</span></li>
            </ul>
            <div className="footer__icons">
              <a className="footer__icon" href={site.phoneHref} aria-label={t.common.call}>
                <Icon name="phone" size={17} />
              </a>
              <a className="footer__icon" href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsapp}>
                <Icon name="chat" size={17} />
              </a>
              <a className="footer__icon" href={"mailto:" + site.email} aria-label={site.email}>
                <Icon name="mail" size={17} />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3>{f.hoursTitle}</h3>
            <ul>
              {t.contact.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <strong dir="auto">{h.time}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {t.common.shopName}. {f.rights}</span>
          <span>{f.credit.replace("{name}", site.name)}</span>
        </div>
      </div>
    </footer>
  );
}
