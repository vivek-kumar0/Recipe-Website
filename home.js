// ===== Visit Recipe Page =====
const recipeBtn = document.getElementById("recipeBtn");
if (recipeBtn) {
  recipeBtn.addEventListener("click", function () {
    window.location.href = "recipe.html";
  });
}

// ===== Dark Mode Toggle =====
const toggleBtn = document.getElementById("toggleMode");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}


