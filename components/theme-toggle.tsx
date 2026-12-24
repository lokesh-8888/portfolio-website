"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button type="button" className="theme" onClick={toggle}>
      <span className="to-dark">Night map</span>
      <span className="to-light">Day map</span>
    </button>
  );
}
