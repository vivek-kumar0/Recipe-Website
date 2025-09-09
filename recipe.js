// ===== Modal Logic =====
const modal = document.getElementById("recipeModal");
const modalTitle = document.getElementById("modalTitle");
const modalSteps = document.getElementById("modalSteps");
const modalQuantity = document.getElementById("modalQuantity");
const modalIngredients = document.getElementById("modalIngredients");
const closeModal = document.querySelector(".modal .close");

function showRecipe(name, steps, quantity, ingredients) {
  modalTitle.textContent = name;
  modalSteps.textContent = `Steps: ${steps}`;
  modalQuantity.textContent = `Quantity: ${quantity}`;
  modalIngredients.textContent = `Ingredients: ${ingredients}`;
  modal.style.display = "flex";
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// ===== Recipe Cards Data =====
const recipes = [
  {
    name: "Cheesy Pasta",
    steps: "Boil pasta. Make white sauce with butter, maida, milk. Add cheese, seasoning. Mix pasta, cook 2 mins.",
    qty: "2 servings",
    ingredients: "Pasta 1 cup, Water 4 cups, Salt, Butter 2 tbsp, Maida 1 tbsp, Milk 1.5 cups, Cheese 1 cup, Spices",
    img: "fastfoodimg/Cheese-Pasta.jpg",
    category: "veg"
  },
  {
    name: "Veg Biryani",
    steps: "Soak basmati rice for 30 minutes. Sauté onions, ginger-garlic paste, and vegetables in oil. Add spices and curd. Layer rice and veggies. Cook on low heat for 15 mins.",
    qty: "4 servings",
    ingredients: "Basmati Rice 1.5 cups, Mixed Vegetables (carrot, beans, peas) 2 cups, Onion 1 large (sliced), Ginger-Garlic Paste 1 tbsp, Biryani Masala 2 tsp, Salt to taste, Oil 2 tbsp, Curd 1/2 cup, Water 3 cups, Mint & Coriander leaves for garnish",
    img: "fastfoodimg/vegbiryani.jpg",
    category: "veg"
  },
  {
    name: "Pav Bhaji",
    steps: "Boil and mash vegetables. In a pan, cook onion, tomato, and spices. Add mashed veggies and simmer with butter. Toast pav with butter. Serve with chopped onions, lemon, and coriander.",
    qty: "2 servings",
    ingredients: "Potatoes, Tomato, Peas, Onion, Capsicum, Pav, Butter, Pav Bhaji Masala, Lemon",
    img: "fastfoodimg/pavbhaji.jpeg",
    category: "veg"
  },
  {
    name: "Jalebi",
    steps: "Prepare a batter with maida and yogurt, let it ferment overnight. Make sugar syrup flavored with cardamom and saffron. Heat ghee in a flat pan. Pour batter into a piping bag and swirl it into hot oil. Fry until crisp and golden. Dip hot jalebis in warm sugar syrup. Serve hot.",
    qty: "4 servings",
    ingredients: "All-purpose Flour (Maida), Yogurt, Baking Powder, Cornflour, Sugar, Water, Cardamom Powder, Saffron Strands, Ghee or Oil for frying",
    img: "fastfoodimg/jalebi.jpeg",
    category: "dessert"
  },
  {
    name: "Egg Roll",
    steps: "Prepare dough with flour and let it rest. Roll into flat circles and cook partially on a pan. Beat eggs with salt and pepper. Pour over the roti and flip to cook. Sauté onions, capsicum, and add sauces. Wrap the cooked egg-roti with fillings. Serve hot with chutney.",
    qty: "2 rolls",
    ingredients: "Flour, Eggs, Onion, Capsicum, Green Chutney, Tomato Sauce, Spices, Oil, Salt",
    img: "fastfoodimg/eggrolll.jpeg",
    category: "nonveg"
  },
  {
    name: "Gajar Ka Halwa",
    steps: "Grate carrots and sauté in ghee. Add milk and simmer until carrots are soft and milk is reduced. Stir in sugar and cardamom. Cook until thick. Add nuts and raisins for garnish.",
    qty: "6 servings",
    ingredients: "Carrots, Milk, Sugar, Ghee, Cardamom, Cashews, Almonds, Raisins",
    img: "fastfoodimg/gajarkahalwa.jpeg",
    category: "dessert"
  },
  {
    name: "Chicken Burger",
    steps: "Shape patties from minced chicken or veg mix. Grill or fry the patty. Toast buns with butter. Assemble lettuce, tomato, cheese, patty, sauces. Cover with top bun and serve.",
    qty: "2 burgers",
    ingredients: "Buns, Chicken/Veg Patty, Lettuce, Tomato, Onion, Mayonnaise, Cheese, Butter",
    img: "fastfoodimg/Burger.jpeg",
    category: "nonveg"
  },
  {
    name: "Paneer Tikka",
    steps: "Cut paneer into cubes. Prepare marinade using curd, spices, ginger-garlic paste, and lemon juice. Coat paneer and veggies in marinade and rest for 30 mins. Skewer paneer, capsicum, onion. Grill or pan-fry until charred.",
    qty: "2 servings",
    ingredients: "Paneer 200g (cubed), Thick Curd 1/2 cup, Ginger-Garlic Paste 1 tsp, Red Chili Powder 1 tsp, Turmeric 1/4 tsp, Garam Masala 1/2 tsp, Lemon Juice 1 tsp, Salt to taste, Capsicum & Onion (cut into chunks), Oil for grilling",
    img: "fastfoodimg/paneertikka.jpg",
    category: "veg"
  },
  {
    name: "Mutton Rogan Josh",
    steps: "Clean and wash mutton pieces. Marinate with curd, turmeric, Kashmiri chili, and salt for 2 hours. Heat mustard oil till smoking, add bay leaf, cinnamon, and cloves. Add finely sliced onions and sauté until golden brown. Add ginger-garlic paste and cook till raw smell disappears. Add the marinated mutton, cook on high flame to seal juices. Add powdered spices and cook till oil separates. Pour in hot water, cover and simmer on low flame for 1.5–2 hours until mutton is tender. Adjust salt and garnish with fresh coriander before serving.",
    qty: "4 servings",
    ingredients: "Mutton (500g), Yogurt (1 cup), Onions (3 large), Garlic (1 tbsp), Ginger (1 tbsp), Kashmiri Red Chili (2 tsp), Garam Masala (1 tsp), Mustard Oil (4 tbsp), Bay Leaf, Cinnamon, Cloves, Salt, Coriander",
    img: "fastfoodimg/Muttonroganjosh.jpg",
    category: "nonveg"
  },
  {
    name: "Butter Chicken",
    steps: "Marinate chicken with yogurt, chili powder, turmeric, and salt. Cook marinated chicken until tender. In butter, sauté tomatoes, garlic, and spices. Blend to make smooth gravy. Add chicken, cream, and simmer till thick.",
    qty: "4 servings",
    ingredients: "Boneless Chicken 500g, Thick Curd 1/2 cup, Red Chili Powder 1 tsp, Turmeric 1/2 tsp, Salt to taste, Butter 3 tbsp, Tomatoes 3 (pureed), Garlic 1 tsp (chopped), Garam Masala 1 tsp, Fresh Cream 1/2 cup, Kasuri Methi (crushed)",
    img: "fastfoodimg/butterchiken.jpg",
    category: "nonveg"
  },
  {
    name: "French Fries",
    steps: "Peel and cut potatoes into sticks. Soak in water for 30 mins. Drain and dry completely. Deep fry on medium heat, then increase heat to crisp. Sprinkle with salt or peri-peri.",
    qty: "2 servings",
    ingredients: "Potatoes, Salt, Oil, Optional Spices",
    img: "fastfoodimg/frenchfries.jpeg",
    category: "veg"
  },
  {
    name: "Chicken 65",
    steps: "Cut boneless chicken into bite-sized pieces. Marinate with yogurt, red chili powder, turmeric, salt, ginger-garlic paste, and cornflour for 1 hour. Heat oil and deep-fry the marinated chicken pieces until golden and crispy. In a separate pan, heat oil, add curry leaves, green chilies, crushed garlic, and sauté. Add the fried chicken and toss well. Sprinkle some lemon juice and serve hot as a snack or side dish.",
    qty: "2–3 servings",
    ingredients: "Boneless Chicken (400g), Yogurt (1/2 cup), Cornflour (3 tbsp), Chili Powder (1 tsp), Turmeric (1/2 tsp), Ginger-Garlic Paste (1 tbsp), Curry Leaves, Green Chilies, Garlic, Oil, Salt, Lemon Juice",
    img: "fastfoodimg/chicken-65.jpg",
    category: "nonveg"
  },
  {
    name: "Gulab Jamun",
    steps: "Make dough using khoya, maida, and baking soda. Roll into smooth balls. Deep fry on low heat until golden brown. Prepare sugar syrup with cardamom and rose water. Soak fried balls in warm syrup for 2 hours before serving.",
    qty: "10 pieces",
    ingredients: "Khoya, Maida, Baking Soda, Sugar, Water, Cardamom, Rose Water, Ghee/Oil",
    img: "fastfoodimg/Gulabjamun.jpeg",
    category: "dessert"
  },
  {
    name: "Chicken Curry",
    steps: "Heat oil and add whole spices (bay leaf, cloves, cinnamon). Add chopped onions and sauté till golden. Add ginger-garlic paste and chopped tomatoes. Cook till oil separates. Add turmeric, red chili powder, coriander powder, and salt. Add chicken pieces and mix well. Cook covered for 10 minutes. Add water and simmer till chicken is fully cooked. Garnish with coriander leaves.",
    qty: "3–4 servings",
    ingredients: "Chicken, Onions, Tomatoes, Ginger-garlic paste, Turmeric, Red chili powder, Coriander powder, Whole spices, Salt, Oil, Coriander leaves",
    img: "fastfoodimg/chicken-curry.jpg",
    category: "nonveg"
  },
  {
    name: "Chowmein",
    steps: "Boil noodles and drain. Heat oil, sauté garlic and onion. Add carrot, capsicum, cabbage. Stir-fry on high flame. Add noodles, sauces, vinegar, and toss well. Garnish with spring onions.",
    qty: "2 servings",
    ingredients: "Noodles, Garlic, Onion, Carrot, Cabbage, Soy Sauce, Vinegar, Chili Sauce, Oil",
    img: "fastfoodimg/chowmein.jpeg",
    category: "veg"
  },

  {
    name: "Fried Rice",
    steps: "Boil rice and let it cool. Heat oil, add chopped garlic and sauté. Add mixed veggies and stir-fry on high flame. Add cooled rice, soy sauce, salt, and pepper. Toss well until evenly mixed and aromatic.",
    qty: "3 servings",
    ingredients: "Cooked Rice 2 cups, Chopped Carrot 1/4 cup, Beans 1/4 cup, Capsicum 1/4 cup, Green Peas 1/4 cup, Garlic 1 tsp (chopped), Soy Sauce 1 tbsp, Salt to taste, Pepper 1/2 tsp, Oil 2 tbsp, Spring Onion for garnish",
    img: "fastfoodimg/friedrice.jpg",
    category: "veg"
  },
  {
    name: "Egg Curry",
    steps: "Boil eggs and peel them. Heat oil, sauté chopped onions till golden. Add ginger-garlic paste, tomatoes, and spices. Cook until masala thickens. Add water and simmer. Add boiled eggs, cook for 5 mins, garnish with coriander.",
    qty: "4 servings",
    ingredients: "4 Boiled Eggs, 2 Onions (finely chopped), 2 Tomatoes (pureed), 1 tsp Ginger-Garlic Paste, 1/2 tsp Turmeric, 1 tsp Red Chili Powder, 1 tsp Coriander Powder, Salt to taste, 2 tbsp Oil, 1.5 cups Water, Fresh Coriander leaves",
    img: "fastfoodimg/Eggcurry.jpg",
    category: "nonveg"
  },
  {
    name: "Custard",
    steps: "Boil milk, add custard powder mixed with cold milk. Stir continuously. Add sugar and cook until thick. Cool and refrigerate. Serve chilled with fruits or dry fruits.",
    qty: "4 servings",
    ingredients: "Custard Powder, Milk, Sugar, Fruits (Optional), Dry Fruits",
    img: "fastfoodimg/Custard.webp",
    category: "dessert"
  },
  {
    name: "Curd",
    steps: "Boil the milk and let it cool till it's lukewarm. Add 1-2 tsp of curd to it. Mix gently and cover the container. Keep in a warm place for 6–8 hours to set. Refrigerate before serving.",
    qty: "500ml (serves 2–3)",
    ingredients: "Milk, Starter Curd (1–2 tsp)",
    img: "fastfoodimg/curd.webp",
    category: "veg"
  }
  ,
  {
    name: "Chole Bhature",
    steps: "Soak chickpeas overnight. Pressure cook until soft. Prepare masala with onion, tomato, and spices. Mix cooked chickpeas into the masala and simmer. For bhature, knead dough with flour, curd, and baking soda. Roll and deep fry. Serve hot.",
    qty: "2 servings",
    ingredients: "1 cup Chickpeas (soaked), 1 Onion (chopped), 1 Tomato (pureed), 1 tsp Ginger-Garlic Paste, 1 tsp Chole Masala, 1/2 tsp Turmeric, Salt to taste, 2 tbsp Oil, 1 cup Maida (flour), 1/4 cup Curd, 1/4 tsp Baking Soda, Water as needed, Oil for frying",
    img: "fastfoodimg/cholabhatura.jpg",
    category: "veg"
  },
  {
    name: "Grilled Fish",
    steps: "Clean the fish and pat dry. Marinate with lemon juice, salt, pepper, and a little oil. Let it rest for 20 minutes. Preheat grill or pan. Grill the fish on medium heat until golden brown and cooked through. Serve with lemon wedges.",
    qty: "2 servings",
    ingredients: "2 Fish Fillets, 1 tbsp Lemon Juice, Salt to taste, 1/2 tsp Black Pepper, 1 tbsp Oil, Lemon slices (for garnish)",
    img: "fastfoodimg/grillfish.jpg",
    category: "nonveg"
  },
  {
    name: "Idli",
    steps: "Soak rice and dal, grind and ferment overnight. Pour batter into greased moulds. Steam for 10–15 mins. Serve with coconut chutney and sambar.",
    qty: "10 idlis",
    ingredients: "Rice, Urad Dal, Salt, Oil",
    img: "fastfoodimg/idli.jpeg",
    category: "veg"
  },
  {
    name: "Brownie",
    steps: "Melt butter and chocolate. Mix in sugar, eggs, and vanilla. Fold in flour and cocoa powder. Pour into a pan and bake at 175°C for 25–30 minutes. Cool and cut into squares.",
    qty: "9 pieces",
    ingredients: "Butter, Dark Chocolate, Sugar, Eggs, Vanilla, Flour, Cocoa Powder, Baking Powder",
    img: "fastfoodimg/Brownie.jpg",
    category: "dessert"
  },

  {
    name: "Kheer",
    steps: "Rinse rice and soak for 30 mins. Boil milk in a heavy-bottomed pan. Add soaked rice and cook on low heat. Stir continuously until rice softens. Add sugar, cardamom, chopped nuts, and raisins. Simmer until thick and creamy. Serve chilled or warm.",
    qty: "3 servings",
    ingredients: "Milk, Basmati Rice, Sugar, Cardamom Powder, Almonds, Cashews, Pistachios, Raisins, Saffron (optional), Ghee",
    img: "fastfoodimg/Kheer.jpeg",
    category: "dessert"
  },
  {
    name: "Matar Paneer",
    steps: "Heat oil and sauté onions. Add ginger-garlic paste and chopped tomatoes. Cook until soft. Mix in spices and cook well. Add green peas and water, simmer for 5 minutes. Add paneer cubes and simmer until everything blends. Garnish with coriander.",
    qty: "3 servings",
    ingredients: "200g Paneer, 1 cup Green Peas, 2 Tomatoes, 1 Onion, 1 tsp Ginger-Garlic Paste, 1/2 tsp Turmeric, 1 tsp Garam Masala, 1 tsp Coriander Powder, Salt, 2 tbsp Oil, Fresh Coriander",
    img: "fastfoodimg/matarpaneer.jpg",
    category: "veg"
  },
  {
    name: "Motichoor Ladoo",
    steps: "Roast gram flour in ghee until aromatic. Add sugar, cardamom, and chopped nuts. Let the mixture cool slightly and shape into balls.",
    qty: "12 ladoos",
    ingredients: "Besan (Gram Flour), Ghee, Sugar, Cardamom, Cashews, Raisins",
    img: "fastfoodimg/Motichoorladoo.jpeg",
    category: "dessert"
  },


  {
    name: "Mix Veg Curry",
    steps: "Chop all vegetables evenly. Heat oil in a pan and sauté onions until golden. Add ginger-garlic paste and cook until aromatic. Stir in tomatoes and cook until soft. Add turmeric, coriander powder, garam masala, and red chili powder. Add chopped vegetables and stir well. Pour in water, cover, and cook until vegetables are tender. Add cream and mix. Simmer for 5 more minutes. Garnish with coriander leaves and serve hot.",
    qty: "4 servings",
    ingredients: "Carrot, Beans, Peas, Potato, Cauliflower, Capsicum, Onion, Tomato, Ginger-Garlic Paste, Green Chilies, Cream, Coriander Powder, Garam Masala, Turmeric, Red Chili Powder, Salt, Fresh Coriander, Oil",
    img: "fastfoodimg/MixVegCurry.jpg",
    category: "veg"
  },
  {
    name: "Medu Vada",
    steps: "Soak urad dal, grind to smooth paste. Add chopped onion, chili, curry leaves. Shape into donuts and deep fry till golden. Serve with coconut chutney.",
    qty: "6 vadas",
    ingredients: "Urad Dal, Onion, Green Chilies, Curry Leaves, Salt, Oil",
    img: "fastfoodimg/meduvada.jpeg",
    category: "veg"
  },
  {
    name: "Chicken Biryani",
    steps: "Marinate chicken with yogurt, spices, and lemon juice for 1 hour. Soak basmati rice for 30 minutes. Heat oil, fry onions until golden brown, remove half for garnishing. Add whole spices, then chicken, and cook until half done. In another pot, boil water with salt and cook rice till 70% done. Layer chicken and rice in a large pot. Sprinkle fried onions, saffron milk, and ghee on top. Cover with lid and cook on low heat (dum) for 20–25 minutes. Let it rest before serving.",
    qty: "4 servings",
    ingredients: "Chicken, Basmati Rice, Yogurt, Onions, Tomatoes, Ginger-Garlic Paste, Green Chilies, Mint Leaves, Coriander Leaves, Saffron, Milk, Ghee, Lemon Juice, Garam Masala, Bay Leaves, Cinnamon, Cloves, Cardamom, Cumin Seeds, Salt, Oil",
    img: "fastfoodimg/ChickenBiryani.jpeg",
    category: "nonveg"
  },
  {
    name: "Chocolate Cake",
    steps: "Mix flour, cocoa powder, baking powder, and sugar. Add eggs, milk, oil, and vanilla. Mix to a smooth batter. Pour into greased pan. Bake at 180°C for 30–35 minutes. Cool and frost as desired.",
    qty: "1 cake (8 slices)",
    ingredients: "Flour, Cocoa Powder, Baking Powder, Eggs, Milk, Oil, Vanilla, Sugar, Chocolate Frosting",
    img: "fastfoodimg/ChocolateCake.webp",
    category: "dessert"
  },
  {
    name: "Chicken Momos",
    steps: "Mix flour with water to form a dough. Prepare stuffing with minced meat/veg, garlic, onion, and spices. Roll small dough balls into thin sheets. Place filling and fold in pleats. Steam for 15–20 mins. Serve with spicy chutney.",
    qty: "12 pieces",
    ingredients: "Flour, Minced Chicken/Veg, Garlic, Onion, Soy Sauce, Cabbage, Spices",
    img: "fastfoodimg/momos.jpeg",
    category: "nonveg"
  },
  {
    name: "Ice Cream",
    steps: "Whisk cream until soft peaks. Fold in condensed milk and vanilla. Freeze for 6–8 hours. Serve chilled.",
    qty: "500ml (4 scoops)",
    ingredients: "Heavy Cream, Condensed Milk, Vanilla Extract",
    img: "fastfoodimg/icecreame.jpeg",
    category: "dessert"
  },
  {
    name: "Chicken Roll",
    steps: "Marinate chicken with yogurt, garlic, and spices. Grill or sauté till cooked. Prepare paratha with dough. Mix cabbage, onion, and mint chutney. Place chicken and veggies on paratha, roll and wrap. Toast slightly before serving.",
    qty: "2 rolls",
    ingredients: "Boneless Chicken, Yogurt, Ginger-Garlic Paste, Paratha, Onion, Cabbage, Green Chutney, Spices",
    img: "fastfoodimg/chickenroll.jpeg",
    category: "nonveg"
  },
  {
    name: "Dosa",
    steps: "Soak rice and urad dal overnight. Grind to smooth batter and ferment for 8–10 hours. Heat tawa, pour batter and spread thin. Drizzle oil, cook till crispy. Serve with chutney and sambar.",
    qty: "4 dosas",
    ingredients: "Rice, Urad Dal, Fenugreek Seeds, Oil, Salt",
    img: "fastfoodimg/dosa.jpg",
    category: "veg"
  },
  {
    name: "Homemade Pizza",
    steps: "In a bowl, mix flour, yeast, sugar, salt, and warm water to make a dough. Let it rise for 1 hour. Roll the dough into a pizza base. Spread pizza sauce evenly. Top with chopped vegetables like capsicum, onion, olives, and tomatoes. Add generous amounts of mozzarella cheese. Preheat oven to 220°C and bake for 15–20 minutes or until the crust is golden and cheese is bubbly. Garnish with oregano and chili flakes. Slice and serve hot.",
    qty: "1 large pizza",
    ingredients: "All-Purpose Flour, Yeast, Sugar, Salt, Warm Water, Pizza Sauce, Capsicum, Onion, Tomato, Olives, Mozzarella Cheese, Oregano, Chili Flakes",
    img: "fastfoodimg/homemadepizza.jpeg",
    category: "veg"
  },
  {
    name: "Veggie Burger",
    steps: "Boil and mash potatoes, mix with grated carrot, peas, breadcrumbs, and spices to form a patty mix. Shape into patties and shallow fry until crispy. Toast burger buns with butter. Layer lettuce, tomato slices, onion rings, and the fried veggie patty. Add cheese slice and sauces like mayo and ketchup. Top with the bun and serve with fries.",
    qty: "2 burgers",
    ingredients: "Potatoes, Carrot, Green Peas, Bread Crumbs, Spices, Burger Buns, Lettuce, Tomato, Onion, Cheese Slices, Mayonnaise, Ketchup, Butter",
    img: "fastfoodimg/vegginburgers.jpg",
    category: "veg"
  }



];

// ===== Generate Cards =====
const cardContainer = document.getElementById("cardContainer");

recipes.forEach((r) => {
  const card = document.createElement("div");
  card.className = "card";
  card.setAttribute("data-category", r.category);

  card.innerHTML = `
    <img src="${r.img}" alt="${r.name}">
    <h3>${r.name}</h3>
    <button onclick="showRecipe(\`${r.name}\`, \`${r.steps}\`, \`${r.qty}\`, \`${r.ingredients}\`)">Show Recipe</button>
  `;

  cardContainer.appendChild(card);
});

// ===== Dark Mode Toggle =====
const toggleBtn = document.getElementById("toggleMode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ===== Search Filter =====
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = title.includes(value) ? "block" : "none";
  });
});

// ===== Category Filter =====
const categoryFilter = document.getElementById("categoryFilter");

categoryFilter.addEventListener("change", () => {
  const selectedCategory = categoryFilter.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const cardCategory = card.dataset.category?.toLowerCase() || "";

    // Show all if "all" is selected or category matches
    if (selectedCategory === "all" || selectedCategory === cardCategory) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});






