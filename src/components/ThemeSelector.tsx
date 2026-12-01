import { Palette } from "lucide-react";
import { useEffect, useState } from "react";

const themes = [
  { id: "green", label: "Xanh lá", value: "#22c55e" },
  { id: "blue", label: "Xanh dương", value: "#3b82f6" },
  { id: "purple", label: "Tím", value: "#8b5cf6" },
  { id: "orange", label: "Cam", value: "#f97316" },
  { id: "pink", label: "Hồng", value: "#ec4899" },
] as const;

type ThemeId = (typeof themes)[number]["id"];
const storageKey = "moneymate-theme";
const modeKey = "moneymate-color-mode";

function applyTheme(themeId: ThemeId) {
  const theme = themes.find((item) => item.id === themeId) ?? themes[0];
  const root = document.documentElement;
  root.style.setProperty("--user-accent", theme.value);
  root.style.setProperty("--brand-green", theme.value);
  root.style.setProperty("--border-focus", theme.value);
}

export default function ThemeSelector() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(storageKey);
    return themes.some((item) => item.id === saved) ? (saved as ThemeId) : "green";
  });
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"dark" | "light">(() => localStorage.getItem(modeKey) === "light" ? "light" : "dark");

  useEffect(() => {
    applyTheme(theme);
    localStorage.setItem(storageKey, theme);
  }, [theme]);

  useEffect(() => { document.documentElement.dataset.themeMode = mode; localStorage.setItem(modeKey, mode); }, [mode]);

  return (
    <div className="theme-selector">
      <button type="button" className="theme-trigger" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Đổi màu giao diện">
        <Palette size={18} />
        <span>Giao diện</span>
      </button>
      {open && (
        <div className="theme-popover" role="dialog" aria-label="Chọn màu giao diện">
          <strong>Màu chủ đạo</strong>
          <p>Chọn màu bạn thấy dễ chịu nhất.</p>
          <div className="theme-modes"><button type="button" className={mode === "dark" ? "selected" : ""} onClick={() => setMode("dark")}>Tối</button><button type="button" className={mode === "light" ? "selected" : ""} onClick={() => setMode("light")}>Sáng</button></div>
          <div className="theme-options">
            {themes.map((item) => (
              <button key={item.id} type="button" className={`theme-option ${theme === item.id ? "selected" : ""}`} onClick={() => { setTheme(item.id); setOpen(false); }}>
                <span style={{ backgroundColor: item.value }} />{item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
