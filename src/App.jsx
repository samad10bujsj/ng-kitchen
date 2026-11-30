
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("All Categories");
const [selectedRecipe, setSelectedRecipe] = useState(null)

  useEffect(() => {
   fetch("https://ng-kitchen-api.onrender.com/recipes")
    .then(response => response.json())
    .then(data => setRecipes(data))

    fetch("https://ng-kitchen-api.onrender.com/categories")
    .then(response => response.json())
    .then(data => setCategories(data))
  }, []);

 const filteredRecipes = recipes.filter(recipe =>
  recipe.name.toLowerCase().includes(search.toLowerCase()) &&
  (selectedCategory === "All Categories" ||
   recipe.category === selectedCategory)
);

  return (
    <div className="app">

      <header className="header">
        <h1>NG <span>KITCHEN™</span></h1>
        <p>Explore a world of recipes below</p>
      </header>

      <section className="hero">
        <h2>Explore Nigerian Recipes</h2>
        <p>Discover delicious meals and learn how to prepare them.</p>

        <input
          type="text"
          placeholder="Search for a recipe here..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </section>

      <main className="container">

  <aside className="sidebar">
    <h2>CATEGORIES</h2>

    <button onClick={() => setSelectedCategory("All Categories")}>
      All Meals
    </button>

    {categories.map((category, index) => (
      <button
        key={index}
        onClick={() => setSelectedCategory(category)}
        className={selectedCategory === category ? "active" : ""}
      >
        {category}
      </button>
    ))}
  </aside>

  <section className="recipes-section">
    <h2 className="section-title">{selectedCategory}</h2>

    <div className="recipe-grid">
      {filteredRecipes.map(recipe => (
        <div className="recipe-card" key={recipe.id}>
          <img src={recipe.image} alt={recipe.name} />

          <div className="recipe-info">
            <h3>{recipe.name}</h3>
            <p>{recipe.description}</p>
            <button onClick={() => setSelectedRecipe(recipe)}>View Recipe</button>
          </div>
        </div>
      ))}
    </div>

    {selectedRecipe && (
  <div className="recipe-details">
    {selectedRecipe !== null && (
  <div className="recipe-overlay">
    <div className="recipe-details">

      

      <h2>{selectedRecipe.name}</h2>

      <h3>Ingredients</h3>
      <ul>
        {selectedRecipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <ol>
        {selectedRecipe.instructions.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
<button onClick={() => setSelectedRecipe(null)}>
        CLOSE
      </button>
    </div>
  </div>
)}
  </div>
)}

    {filteredRecipes.length === 0 && (
      <p className="empty">No recipes found.</p>
    )}
  </section>

</main>

      <footer>
        <h3>NG KITCHEN™</h3>
        <p>Bringing Nigerian recipes to your screen.</p>
        <p>© 2026 NG KITCHEN™</p>
      </footer>

    </div>
  );
}

export default App;
