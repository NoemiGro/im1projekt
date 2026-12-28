document.addEventListener("DOMContentLoaded", () => {

  const toggle = document.querySelector("#toggle-theme");
  const homeIcon = document.querySelector("#home-icon");

  if (!toggle) return;

  const saved = localStorage.getItem("theme") || "light";

  document.body.dataset.theme = saved;

  // Haus-Icon anpassen
  if (homeIcon) {
    homeIcon.src = saved === "dark"
        ? "bilder/startseite/hausweiss.png"
        : "bilder/startseite/hausschwarz.png";
  }

  toggle.textContent = saved === "dark"
      ? "Lightmode"
      : "Darkmode";

  toggle.addEventListener("click", () => {

    const next =
        document.body.dataset.theme === "light"
            ? "dark"
            : "light";

    document.body.dataset.theme = next;

    localStorage.setItem("theme", next);

    // Haus-Icon wechseln
    if (homeIcon) {
      homeIcon.src = next === "dark"
          ? "bilder/startseite/hausweiss.png"
          : "bilder/startseite/hausschwarz.png";
    }

    toggle.textContent = next === "dark"
        ? "Lightmode"
        : "Darkmode";

  });

});