export const themes = {
  neonBlue: {
    label: "Neon Blue",
    background: "#07080c",
    grid: "rgba(88, 217, 255, 0.16)",
    primary: "#49d7ff",
    secondary: "#ff3f8f",
    accent: "#eaff6a",
    text: "#eef8ff",
    warning: "#ffb347",
    danger: "#ff3b3b"
  },
  streetAmber: {
    label: "Street Amber",
    background: "#0d0b08",
    grid: "rgba(255, 180, 74, 0.14)",
    primary: "#ffb84d",
    secondary: "#42e8b4",
    accent: "#ffffff",
    text: "#fff7e8",
    warning: "#ffd15c",
    danger: "#ff4d4d"
  },
  toxicGreen: {
    label: "Toxic Green",
    background: "#050b08",
    grid: "rgba(97, 255, 90, 0.13)",
    primary: "#66ff5f",
    secondary: "#54d7ff",
    accent: "#f9ff6a",
    text: "#ecffee",
    warning: "#ffcb4b",
    danger: "#ff4040"
  }
};

export function getTheme(name) {
  return themes[name] ?? themes.neonBlue;
}
