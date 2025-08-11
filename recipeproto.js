// Updated JavaScript for smooth animations
let input = document.querySelector(".searchbox");
let search = document.querySelector(".search");
let recipecontainer = document.querySelector(".recipecontainer");
let recipedets = document.querySelector(".recipedets");
let recipecontent = document.querySelector(".recipecontent");
let closebtn = document.querySelector(".closebtn");
let dropdown = document.querySelector(".navbar li:nth-child(4)");

// Create backdrop element
const backdrop = document.createElement("div");
backdrop.classList.add("modal-backdrop");
document.body.appendChild(backdrop);

fetchapi = async (arg) => {
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${arg}`);
    const response = await data.json();
    console.log(response);
    
    setTimeout(() => {
        recipecontainer.innerHTML = " ";
        if (response.meals) { // Check if meals exist
            response.meals.forEach((meal) => {
                const recipediv = document.createElement("div");
                recipediv.classList.add("recipe");
                recipediv.innerHTML = `<img src ="${meal.strMealThumb}"></img>
                <h1>${meal.strArea}</h1>
                <h2>${meal.strCategory}</h2>`;

                const button1 = document.createElement("button");
                button1.classList.add("view");
                button1.innerHTML = `<span>VIEW MORE </span>`;
                recipediv.appendChild(button1);

                const getingredients = (meal) => {
                    let ingredient_list = "";
                    for (let i = 1; i <= 20; i++) {
                        const ingredient = meal[`strIngredient${i}`];
                        const quantity = meal[`strMeasure${i}`];
                        if (ingredient && ingredient.trim() !== "") {
                            ingredient_list += `<li>${quantity ? quantity + " " : ""}${ingredient} </li>`;
                        } else {
                            break;
                        }
                    }
                    return ingredient_list;
                }

                const getmeasures = (meal) => {
                    return `<p>${meal.strInstructions}</p>`;
                }

                const infopop = (meal) => {
                    recipecontent.innerHTML = `<div class="scroll">
                                             <h2>${meal.strMeal}</h2>
                                             <h2>INGREDIENTS:</h2>
                                             <ul>${getingredients(meal)}</ul>
                                             <h2>INSTRUCTIONS:</h2>
                                             <div>${getmeasures(meal)}</div>
                                             </div>`;
                    
                    // Show modal with smooth animation
                    showModal();
                }

                button1.addEventListener("click", () => {
                    console.log("View More clicked");
                    infopop(meal);
                });

                recipecontainer.appendChild(recipediv);
            });
        } else {
            recipecontainer.innerHTML = `<h1 class="loading">No recipes found. Try another search.</h1>`;
        }
    }, 4000);
}

// Function to show modal smoothly
function showModal() {
    // Show backdrop first
    backdrop.classList.add("show");
    
    // Small delay to ensure backdrop is visible
    setTimeout(() => {
        recipedets.classList.add("show");
    }, 50);
    
    // Prevent body scroll
    document.body.style.overflow = "hidden";
}

// Function to hide modal smoothly
function hideModal() {
    recipedets.classList.remove("show");
    backdrop.classList.remove("show");
    
    // Re-enable body scroll
    document.body.style.overflow = "auto";
}

// Close button event listener
closebtn.addEventListener("click", () => {
    recipedets.style.display = "none";
    hideModal();
    console.log("closeeee");
});

// Close when clicking backdrop
backdrop.addEventListener("click", () => {
    hideModal();
});

// Close with Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && recipedets.classList.contains("show")) {
        hideModal();
    }
});

search.addEventListener("click", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (val) {
        recipecontainer.innerHTML = `
            <h1 class="loading">
            <span class="dot">.</span>
            <span class="dot">.</span>
            <span class="dot">.</span>
            </h1>`;
        fetchapi(val);
    } else {
        recipecontainer.innerHTML = `<h1 class="loading">Please enter a recipe name to search.</h1>`;
    }
});

// Function to create and manage radio buttons for dietary preference
const createDietaryPreferenceRadios = () => {
    // Check if the radio button container already exists to prevent multiple creations
    if (!dropdown.querySelector(".dietary-options")) {
        const dietaryOptionsDiv = document.createElement("div");
        dietaryOptionsDiv.classList.add("dietary-options");
        
        // Veg Radio Button
        const vegLabel = document.createElement("label");
        vegLabel.classList.add("radio-label");
        const vegInput = document.createElement("input");
        vegInput.type = "radio";
        vegInput.name = "dietaryPreference";
        vegInput.value = "veg";
        vegLabel.appendChild(vegInput);
        vegLabel.appendChild(document.createTextNode(" Veg"));
        
        // Non-Veg Radio Button
        const nonVegLabel = document.createElement("label");
        nonVegLabel.classList.add("radio-label");
        const nonVegInput = document.createElement("input");
        nonVegInput.type = "radio";
        nonVegInput.name = "dietaryPreference";
        nonVegInput.value = "non-veg";
        nonVegLabel.appendChild(nonVegInput);
        nonVegLabel.appendChild(document.createTextNode(" Non-Veg"));

        dietaryOptionsDiv.appendChild(vegLabel);
        dietaryOptionsDiv.appendChild(document.createElement("br")); // New line
        dietaryOptionsDiv.appendChild(nonVegLabel);
        
        dropdown.appendChild(dietaryOptionsDiv);
    }
};

dropdown.addEventListener("click", () => {
  createDietaryPreferenceRadios();
});
