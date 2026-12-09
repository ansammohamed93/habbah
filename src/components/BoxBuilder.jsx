import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { money } from "../lib/money.js";
import Icon from "./Icons.jsx";

const CAPACITY = 6;
const STORE = "habbah:box";

// البوكس: بتدوس على حاجة من الكاونتر فتدخل البوكس، وتدوس عليها تاني فتخرج.
// الإجمالي بيتحسب من أسعار الكاونتر، والباريستا بيرشح حاجة حسب اللي في البوكس.
export default function BoxBuilder() {
  const { t, isAr } = useLang();
  const b = t.box;
  const [chosen, setChosen] = useState([]);
  const [announce, setAnnounce] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORE) || "[]");
      if (Array.isArray(saved)) setChosen(saved.filter((id) => b.items.some((i) => i.id === id)).slice(0, CAPACITY));
    } catch {
      /* البوكس المحفوظ مش مقروء، نبدأ فاضي */
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORE, JSON.stringify(chosen));
  }, [chosen]);

  const total = useMemo(
    () => chosen.reduce((sum, id) => sum + (b.items.find((i) => i.id === id)?.price || 0), 0),
    [chosen, b.items]
  );

  const full = chosen.length >= CAPACITY;
  const kinds = chosen.map((id) => b.items.find((i) => i.id === id)?.kind);
  const pairing = useMemo(() => {
    if (chosen.length < 2) return b.pairings.none;
    const drinks = kinds.filter((k) => k === "drink").length;
    const sweet = kinds.filter((k) => k === "sweet").length;
    const savoury = kinds.filter((k) => k === "savoury").length;
    if (drinks === 0) return b.pairings.needDrink;
    if (sweet >= savoury + 2) return b.pairings.sweetHeavy;
    if (savoury >= sweet + 2) return b.pairings.savouryHeavy;
    if (drinks >= 2) return b.pairings.withDrink;
    return b.pairings.balanced;
  }, [chosen, kinds, b.pairings]);

  const nameOf = (id) => b.items.find((i) => i.id === id)?.name || "";

  // الضغط السريع على أكتر من قطعة في نفس اللحظة لازم يتحسب كله،
  // فالتحديث بيتم على القيمة السابقة نفسها مش على اللي في الرندر.
  const toggle = (item) => {
    setChosen((prev) => {
      if (prev.includes(item.id)) return prev.filter((id) => id !== item.id);
      if (prev.length >= CAPACITY) return prev;
      return [...prev, item.id];
    });
  };

  // الإعلان لقارئ الشاشة بيتحسب من الفرق بين البوكس قبل وبعد، مش من ضغطة الزر.
  const previous = useRef([]);
  useEffect(() => {
    const before = previous.current;
    const priceOf = (id) => b.items.find((i) => i.id === id)?.price || 0;
    const sum = (list) => list.reduce((t, id) => t + priceOf(id), 0);
    if (chosen.length > before.length) {
      const added = chosen.find((id) => !before.includes(id));
      setAnnounce(b.announceAdd.replace("{name}", nameOf(added)).replace("{total}", money(sum(chosen))));
    } else if (chosen.length < before.length) {
      const removed = before.find((id) => !chosen.includes(id));
      if (!chosen.length) setAnnounce(b.announceReset);
      else setAnnounce(b.announceRemove.replace("{name}", nameOf(removed)).replace("{total}", money(sum(chosen))));
    }
    previous.current = chosen;
  }, [chosen, b]);

  useEffect(() => {
    if (full && chosen.length === CAPACITY) setAnnounce((a) => (a === b.announceFull ? a : a));
  }, [full, chosen.length, b.announceFull]);

  const order = () => {
    const lines = [b.whatsappIntro];
    chosen.forEach((id) => {
      const it = b.items.find((i) => i.id === id);
      lines.push("- " + it.name + " · " + money(it.price) + " " + t.common.currency);
    });
    lines.push(b.whatsappTotal + ": " + money(total) + " " + t.common.currency);
    return "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  };

  return (
    <div className="box">
      <div className="box__counter">
        <div className="box__counter-head">
          <h2>{b.counterTitle}</h2>
          <p>{b.counterHint}</p>
        </div>
        <ul className="counter-list">
          {b.items.map((it) => {
            const inside = chosen.includes(it.id);
            const blocked = !inside && full;
            return (
              <li key={it.id}>
                <button
                  type="button"
                  className={"counter-item" + (inside ? " is-in" : "")}
                  onClick={() => (blocked ? setAnnounce(b.capacityFull) : toggle(it))}
                  aria-pressed={inside}
                  aria-disabled={blocked}
                  title={blocked ? b.capacityFull : it.name}
                >
                  <span className="counter-item__icon"><Icon name={it.icon} size={22} /></span>
                  <span className="counter-item__text">
                    <strong>{it.name}</strong>
                    <small>{it.note}</small>
                  </span>
                  <span className="counter-item__price" dir="ltr">{money(it.price)}</span>
                  <span className="counter-item__mark" aria-hidden="true">
                    <Icon name={inside ? "minus" : "plus"} size={15} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="box__panel" aria-live="polite">
        <h2>{b.boxTitle}</h2>

        {chosen.length === 0 ? (
          <div className="box__empty">
            <p className="box__empty-title">{b.emptyTitle}</p>
            <p>{b.emptyText}</p>
          </div>
        ) : (
          <ul className="box__lines">
            {chosen.map((id) => {
              const it = b.items.find((i) => i.id === id);
              return (
                <li key={id}>
                  <span>{it.name}</span>
                  <span dir="ltr">{money(it.price)}</span>
                  <button type="button" onClick={() => (blocked ? setAnnounce(b.capacityFull) : toggle(it))} aria-label={b.announceRemove.replace("{name}", it.name).replace("{total}", "")}>
                    <Icon name="minus" size={14} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <dl className="box__sum">
          <div>
            <dt>{b.itemsLabel}</dt>
            <dd dir="ltr">{chosen.length} / {CAPACITY}</dd>
          </div>
          <div>
            <dt>{b.totalLabel}</dt>
            <dd dir="ltr">{money(total)} <i>{t.common.currency}</i></dd>
          </div>
        </dl>

        <p className={"box__capacity" + (full ? " is-full" : "")}>{full ? b.capacityFull : b.capacityLabel}</p>

        <div className="box__pairing">
          <span>{b.pairingLabel}</span>
          <p>{pairing}</p>
        </div>

        <a
          className={"btn btn--primary box__cta" + (chosen.length ? "" : " is-off")}
          href={chosen.length ? order() : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={chosen.length ? undefined : true}
          onClick={(e) => { if (!chosen.length) e.preventDefault(); }}
        >
          {b.cta}
        </a>
        <p className="box__note">{b.ctaNote}</p>
        {chosen.length > 0 && (
          <button type="button" className="box__reset" onClick={() => setChosen([])}>
            {b.reset}
          </button>
        )}

        <p className="box__announce" role="status">{announce}</p>
      </aside>
    </div>
  );
}
