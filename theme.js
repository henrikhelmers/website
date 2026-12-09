// Loaded synchronously in <head> so the page never flashes the default color.
const defaultColor = "#F0EEE9";

function readColor() {
  try {
    const color = localStorage.getItem("color");
    return color === "www" || CSS.supports("color", color) ? color : defaultColor;
  } catch {
    return defaultColor;
  }
}

function saveColor(color) {
  try {
    localStorage.setItem("color", color);
  } catch {}
}

function applyColor(color) {
  document.documentElement.classList.toggle("theme-www", color === "www");
  if (color !== "www") document.documentElement.style.setProperty("--color", color);
}

applyColor(readColor());
