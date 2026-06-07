const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const resultsDiv = document.getElementById("results");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("close-modal");

// Fetch recipes from API
async function getRecipes(query) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const data = await res.json();
  if (data.meals) {
    displayRecipes(data.meals);
  } else {
    resultsDiv.innerHTML = `<p>No recipes found. Try another search.</p>`;
  }
}

// Display recipes as cards
function displayRecipes(meals) {
  resultsDiv.innerHTML = "";
  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <button class="view-btn" data-id="${meal.idMeal}">View Recipe</button>
    `;
    resultsDiv.appendChild(card);
  });

  // Add event listeners to "View Recipe" buttons
  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      getRecipeDetails(btn.getAttribute("data-id"));
    });
  });
}

// Fetch recipe details
async function getRecipeDetails(id) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  const data = await res.json();
  const meal = data.meals[0];
  showModal(meal);
}

// Show recipe details in modal
function showModal(meal) {
  modalBody.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width:100%;border-radius:8px;">
    <h3>Ingredients:</h3>
    <ul>
      ${getIngredients(meal).map(ing => `<li>${ing}</li>`).join("")}
    </ul>
    <h3>Instructions:</h3>
    <p>${meal.strInstructions}</p>
    ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank">Watch on YouTube</a>` : ""}
  `;
  modal.classList.remove("hidden");
}

// Extract ingredients from meal object
function getIngredients(meal) {
  let ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }
  return ingredients;
}

// Close modal
closeModal.addEventListener("click", () => modal.classList.add("hidden"));
window.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

// Search on button click
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) getRecipes(query);
});
