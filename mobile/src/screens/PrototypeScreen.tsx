import { WebView } from "react-native-webview";

import { useTheme } from "@/theme/ThemeProvider";

const HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>LifeReplay</title>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { height: 100%; overflow: hidden; }
    body { background: #0A0B0F; display: flex; align-items: center; justify-content: center; font-family: -apple-system, system-ui, sans-serif; }
    #root { width: 100%; height: 100%; overflow-y: auto; }
    #root::-webkit-scrollbar { display: none; }
  </style>
</head>
<body><div id="root"></div>
<script type="text/babel">
const { useState, useEffect, useMemo } = React;

const palette = {
  dark: { bg: "#14171F", elevated: "#1C2029", text: "#E7E6E1", sub: "#9BA0AC", line: "#2A2E38" },
  light: { bg: "#EEF1ED", elevated: "#FFFFFF", text: "#1D2321", sub: "#666F6A", line: "#DBE0D9" },
};
const category = {
  focus: { label: "Concentration", color: "#6B8F71" },
  distraction: { label: "Distraction", color: "#C97B63" },
  pause: { label: "Pause", color: "#D9C7A3" },
  meeting: { label: "Réunion", color: "#5B7290" },
  commute: { label: "Déplacement", color: "#8A8F9E" },
};
const accent = "#D9A24B";

const timeline = [
  { start: "07:00", end: "07:30", type: "pause", label: "Réveil", detail: "Premier contact avec le téléphone après le réveil — dans votre moyenne habituelle." },
  { start: "07:30", end: "09:00", type: "focus", label: "Travail — Notes", detail: "L'un de vos plus longs blocs de concentration matinale ce mois-ci, sans interruption." },
  { start: "09:00", end: "09:45", type: "meeting", label: "Réunion équipe", detail: "Réunion de 45 min. Vos réunions du matin précèdent souvent une baisse de focus." },
  { start: "09:45", end: "10:15", type: "distraction", label: "Réseaux sociaux", detail: "Pattern fréquent après une réunion longue — 6 changements d'application en 12 minutes." },
  { start: "10:15", end: "12:00", type: "focus", label: "Travail — Rapport", detail: "Reprise de concentration solide, votre créneau le plus productif historiquement." },
  { start: "12:00", end: "13:00", type: "pause", label: "Pause déjeuner", detail: "Pause régulière, cohérente avec vos habitudes des 30 derniers jours." },
  { start: "13:00", end: "13:20", type: "commute", label: "Déplacement", detail: "Court trajet, sans impact notable détecté sur le reste de l'après-midi." },
  { start: "13:20", end: "15:00", type: "distraction", label: "Emails & messages", detail: "Fragmentation élevée : 14 changements d'application par heure, au-dessus de votre moyenne." },
  { start: "15:00", end: "16:30", type: "focus", label: "Travail — Design", detail: "Bloc de concentration correct, légèrement plus court que votre moyenne d'après-midi." },
  { start: "16:30", end: "17:00", type: "pause", label: "Pause", detail: "Pause courte, bien placée après un bloc de focus." },
  { start: "17:00", end: "19:00", type: "commute", label: "Trajet retour + courses", detail: "Rien de particulier à signaler sur ce créneau." },
  { start: "19:00", end: "22:30", type: "pause", label: "Soirée", detail: "Soirée calme, usage du téléphone stable et dans votre norme habituelle." },
];

const toMinutes = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const dayStart = toMinutes("07:00");
const dayEnd = toMinutes("22:30");
const totalSpan = dayEnd - dayStart;

const scores = { productivite: 78, focus: 71, energie: 64, stabilite: 82 };
const weekly = [
  { day: "Lun", value: 62 }, { day: "Mar", value: 70 }, { day: "Mer", value: 55 },
  { day: "Jeu", value: 74 }, { day: "Ven", value: 68 }, { day: "Sam", value: 80 }, { day: "Dim", value: 78 },
];
const insights = [
  "Vos matins sont en moyenne 30 % plus productifs que vos après-midis sur les 30 derniers jours.",
  "Les journées avec une réunion avant 10h montrent un score de focus inférieur d'environ 15 points.",
  "Votre bloc de concentration le plus long survient presque toujours entre 10h15 et midi.",
];

function ScoreRing({ value, label, color, sub }) {
  const circumference = 2 * Math.PI * 34;
  const offset = circumference - (value / 100) * circumference;
  return React.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 16, padding: 16, background: sub.elevated, border: "1px solid " + sub.line } },
    React.createElement("svg", { width: 84, height: 84, viewBox: "0 0 84 84" },
      React.createElement("circle", { cx: 42, cy: 42, r: 34, fill: "none", stroke: sub.line, strokeWidth: 7 }),
      React.createElement("circle", { cx: 42, cy: 42, r: 34, fill: "none", stroke: color, strokeWidth: 7, strokeLinecap: "round", strokeDasharray: circumference, strokeDashoffset: offset, transform: "rotate(-90 42 42)", style: { transition: "stroke-dashoffset 900ms ease-out" } }),
      React.createElement("text", { x: 42, y: 47, textAnchor: "middle", fontSize: 20, fontWeight: 600, fill: sub.text }, value)
    ),
    React.createElement("span", { style: { marginTop: 8, fontSize: 11, color: sub.sub, textAlign: "center", letterSpacing: "0.03em" } }, label)
  );
}

function App() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState("today");
  const [selected, setSelected] = useState(null);
  const c = dark ? palette.dark : palette.light;

  const blocks = useMemo(() =>
    timeline.map(b => ({ ...b, widthPct: ((toMinutes(b.end) - toMinutes(b.start)) / totalSpan) * 100 })), []);

  return React.createElement("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", background: c.bg } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "40px 24px 12px" } },
      React.createElement("div", null,
        React.createElement("div", { style: { fontSize: 22, fontWeight: 600, color: c.text, letterSpacing: "-0.02em" } }, "LifeReplay"),
        React.createElement("div", { style: { fontSize: 12, color: c.sub, marginTop: 2 } }, "Jeudi 4 juillet")
      ),
      React.createElement("button", { onClick: () => setDark(d => !d), style: { width: 36, height: 36, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", background: c.elevated, border: "1px solid " + c.line, cursor: "pointer" } },
        dark
          ? React.createElement("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: c.sub, strokeWidth: 2 },
              React.createElement("circle", { cx: 12, cy: 12, r: 5 }),
              React.createElement("path", { d: "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" })
            )
          : React.createElement("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: c.sub, strokeWidth: 2 },
              React.createElement("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
            )
      )
    ),
    React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "0 24px 12px", display: "flex", flexDirection: "column", gap: 16 } },
      tab === "today" && [
        React.createElement("p", { key: "p", style: { color: c.sub, fontSize: 13, lineHeight: 1.6 } }, "Une journ\u00e9e globalement stable, avec un tr\u00e8s bon bloc de concentration en fin de matin\u00e9e."),
        React.createElement("div", { key: "rings", style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 } },
          React.createElement(ScoreRing, { value: scores.productivite, label: "Productivit\u00e9", color: category.focus.color, sub: c }),
          React.createElement(ScoreRing, { value: scores.focus, label: "Focus", color: accent, sub: c }),
          React.createElement(ScoreRing, { value: scores.energie, label: "\u00c9nergie", color: category.meeting.color, sub: c }),
          React.createElement(ScoreRing, { value: scores.stabilite, label: "Stabilit\u00e9", color: category.pause.color, sub: c })
        ),
        React.createElement("div", { key: "insight", style: { borderRadius: 16, padding: 16, background: c.elevated, border: "1px solid " + c.line } },
          React.createElement("div", { style: { fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: accent, marginBottom: 6 } }, "Insight du jour"),
          React.createElement("p", { style: { color: c.text, fontSize: 14, lineHeight: 1.55 } }, insights[0])
        )
      ],
      tab === "replay" && [
        React.createElement("p", { key: "p", style: { color: c.sub, fontSize: 13, lineHeight: 1.6 } }, "Touchez un moment de la journ\u00e9e pour comprendre ce qui s'y est pass\u00e9."),
        React.createElement("div", { key: "bar", style: { display: "flex", width: "100%", height: 52, borderRadius: 12, overflow: "hidden", border: "1px solid " + c.line } },
          blocks.map((b, i) =>
            React.createElement("button", { key: i, onClick: () => setSelected(b), style: { width: b.widthPct + "%", background: category[b.type].color, opacity: selected === b ? 1 : 0.85, outline: selected === b ? "2px solid " + c.text : "none", outlineOffset: -2, height: "100%", border: "none", cursor: "pointer", transition: "opacity 200ms" } })
          )
        ),
        React.createElement("div", { key: "labels", style: { display: "flex", justifyContent: "space-between", fontSize: 10, color: c.sub } },
          React.createElement("span", null, "07:00"),
          React.createElement("span", null, "22:30")
        ),
        React.createElement("div", { key: "legend", style: { display: "flex", flexWrap: "wrap", gap: 10 } },
          Object.entries(category).map(([k, v]) =>
            React.createElement("div", { key: k, style: { display: "flex", alignItems: "center", gap: 5 } },
              React.createElement("span", { style: { width: 8, height: 8, borderRadius: 4, background: v.color, display: "inline-block" } }),
              React.createElement("span", { style: { fontSize: 11, color: c.sub } }, v.label)
            )
          )
        ),
        selected
          ? React.createElement("div", { key: "detail", style: { borderRadius: 16, padding: 16, background: c.elevated, border: "1px solid " + c.line } },
              React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 } },
                React.createElement("span", { style: { color: c.text, fontWeight: 600, fontSize: 14 } }, selected.label),
                React.createElement("button", { onClick: () => setSelected(null), style: { background: "none", border: "none", cursor: "pointer", color: c.sub } },
                  React.createElement("svg", { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 },
                    React.createElement("path", { d: "M18 6L6 18M6 6l12 12" })
                  )
                )
              ),
              React.createElement("div", { style: { fontSize: 11, color: c.sub, marginBottom: 8 } }, selected.start + " \u2013 " + selected.end),
              React.createElement("p", { style: { color: c.text, fontSize: 13, lineHeight: 1.55 } }, selected.detail)
            )
          : React.createElement("div", { key: "hint", style: { borderRadius: 16, padding: 20, textAlign: "center", border: "1px dashed " + c.line, color: c.sub, fontSize: 13, background: c.elevated } },
              "S\u00e9lectionnez un moment ci-dessus"
            )
      ],
      tab === "insights" && [
        React.createElement("p", { key: "p", style: { color: c.sub, fontSize: 13, lineHeight: 1.6 } }, "Votre score de stabilit\u00e9 sur les 7 derniers jours."),
        React.createElement("div", { key: "chart", style: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 120, padding: "0 2px" } },
          weekly.map((d, i) =>
            React.createElement("div", { key: i, style: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" } },
              React.createElement("div", { style: { width: 20, height: d.value + "%", background: i === weekly.length - 1 ? accent : c.line, borderRadius: 6, transition: "height 700ms ease-out" } }),
              React.createElement("span", { style: { fontSize: 10, color: c.sub, marginTop: 6 } }, d.day)
            )
          )
        ),
        React.createElement("div", { key: "cards", style: { display: "flex", flexDirection: "column", gap: 10 } },
          insights.map((text, i) =>
            React.createElement("div", { key: i, style: { borderRadius: 16, padding: 16, background: c.elevated, border: "1px solid " + c.line } },
              React.createElement("p", { style: { color: c.text, fontSize: 13, lineHeight: 1.55 } }, text)
            )
          )
        )
      ]
    ),
    React.createElement("div", { style: { display: "flex", justifyContent: "space-around", alignItems: "center", padding: "10px 16px 24px", borderTop: "1px solid " + c.line, background: c.bg } },
      [
        { id: "today", label: "Aujourd'hui", icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
        { id: "replay", label: "Replay", icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' },
        { id: "insights", label: "Tendances", icon: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>' },
      ].map(({ id, label, icon }) =>
        React.createElement("button", { key: id, onClick: () => setTab(id), style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", color: tab === id ? accent : c.sub } },
          React.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: tab === id ? 2.4 : 1.8, strokeLinecap: "round", strokeLinejoin: "round", dangerouslySetInnerHTML: { __html: icon } }),
          React.createElement("span", { style: { fontSize: 10 } }, label)
        )
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
</script></body>
</html>`;

export default function PrototypeScreen() {
  const { colors: c } = useTheme();

  return (
    <WebView
      source={{ html: HTML }}
      style={{ backgroundColor: c.background, flex: 1 }}
      javaScriptEnabled
      domStorageEnabled
      scrollEnabled={false}
      bounces={false}
    />
  );
}
