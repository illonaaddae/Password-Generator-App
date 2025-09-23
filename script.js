const toggleBtn = document.getElementById("toggle-theme");
const card = document.getElementById("main");

// Default: Dark Mode
card.classList.remove("light-mode");

toggleBtn.addEventListener("click", () => {
  card.classList.toggle("light-mode");

  // Save Preference
  if (card.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

// Load saved preference
if (localStorage.getItem("theme") === "light") {
  card.classList.add("light-mode");
  toggle.checked = true;
}
