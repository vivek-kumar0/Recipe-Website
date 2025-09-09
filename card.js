function showFullRecipe(title, steps, qty) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalSteps").textContent = steps;
  document.getElementById("modalQty").textContent = qty;
  document.getElementById("recipeModal").style.display = "block";
}

function closeRecipeModal() {
  document.getElementById("recipeModal").style.display = "none";
}
