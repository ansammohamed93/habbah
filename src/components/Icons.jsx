// كل الرموز رسومات خط واحد، عشان الأسلوب يفضل واحد في كل الصفحات.
const PATHS = {
  espresso: "M6 9h9a2.5 2.5 0 0 1 0 5H6V9Z M6 9V7h9 M4 19h13 M9.5 4.5v1 M12.5 4v1.5",
  cup: "M5 8h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8Z M16 9h2a2.5 2.5 0 0 1 0 5h-2 M4 20h13",
  filter: "M5 5h14l-5.5 7v6l-3 1.5v-7.5L5 5Z",
  iced: "M7 4h10l-1.2 16H8.2L7 4Z M9 9.5h6 M9 14h6 M12 2v2",
  bread: "M4 12a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5Z M9 9.5v8 M13 9.5v8",
  croissant: "M3 15c2.5 2 5 2 9 0s6.5-2 9 0 M5 13c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5 M12 8.5V6",
  focaccia: "M4 15h16a8 8 0 0 0-16 0Z M8 11.5h.01M12 10.5h.01M16 11.5h.01 M3 18h18",
  roll: "M12 12a8 8 0 1 1 0-.01Z M12 12a4.5 4.5 0 1 1 0-.01Z M12 12a1.5 1.5 0 1 1 0-.01Z",
  cake: "M4 20v-7l8-3 8 3v7 M4 16h16 M12 10V7 M10 7h4",
  slice: "M4 18 18 5l2 3-11 12-5-2Z M11 9.5l3.5 3.5",
  cookie: "M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4.5-4A4 4 0 0 1 12 3Z M9 11h.01M14 13h.01M10 16h.01",
  brownie: "M4 6h16v12H4V6Z M8 6v12 M12 6v12 M16 6v12",
  bean: "M12 3c4 3 4 15 0 18 M12 3c-4 3-4 15 0 18 M8.5 7.5c2 2 5 2 7 0 M8.5 16.5c2-2 5-2 7 0",
  wheat: "M12 21V9 M12 9c0-3 2-5 4-6-1 3-1 5-4 6Z M12 9c0-3-2-5-4-6 1 3 1 5 4 6Z M12 14c0-3 2-5 4-6-1 3-1 5-4 6Z M12 14c0-3-2-5-4-6 1 3 1 5 4 6Z",
  leaf: "M5 19c0-8 5-13 14-14 1 9-5 15-14 14Z M5 19c3-4 6-6 10-7",
  oven: "M4 20V6h16v14H4Z M4 11h16 M8 15h8 M8 8.5h.01M11 8.5h.01",
  sandwich: "M4 12 12 5l8 7H4Z M4 16h16 M6 19h12",
  box: "M4 8 12 4l8 4v9l-8 4-8-4V8Z M4 8l8 4 8-4 M12 12v9",
  plus: "M12 5v14 M5 12h14",
  minus: "M5 12h14",
  check: "M4.5 12.5 9 17l10-10",
  arrow: "M5 12h13 M12 5.5 18.5 12 12 18.5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 7v5l3.5 2",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z M12 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  phone: "M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z",
  mail: "M3 6h18v12H3V6Z M3 7l9 6 9-6",
  chat: "M4 5h16v10.5H9.5L4 20V5Z M8.5 10.2h7",
};

export default function Icon({ name, size = 20, stroke = 1.6, className = "" }) {
  const d = PATHS[name] || PATHS.check;
  return (
    <svg
      className={"icon " + className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
