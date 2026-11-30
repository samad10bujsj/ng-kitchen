
const express = require("express");
const cors = require("cors");
const recipes = require("./recipes.json");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Nigerian Recipe API!",
    endpoints: [
      "/recipes",
      "/categories",
      "/recipes/1",
      "/recipes/category/Rice Dishes",
      "/recipes/search?q=jollof"
    ]
  });
});

// Get all recipes
app.get("/recipes", (req, res) => {
  res.json(recipes);
});

// Get one recipe
app.get("/recipes/:id", (req, res) => {
  const recipe = recipes.find(
    item => item.id === Number(req.params.id)
  );

  if (!recipe) {
    return res.status(404).json({
      message: "Recipe not found"
    });
  }

  res.json(recipe);
});

// Get categories
app.get("/categories", (req, res) => {
  const categories = [...new Set(
    recipes.map(recipe => recipe.category)
  )];

  res.json(categories);
});

// Get recipes by category
app.get("/recipes/category/:category", (req, res) => {
  const category = req.params.category.toLowerCase();

  const results = recipes.filter(recipe =>
    recipe.category.toLowerCase() === category
  );

  res.json(results);
});

// Search recipes
app.get("/recipes/search", (req, res) => {
  const search = (req.query.q || "").toLowerCase();

  const results = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(search)
  );

  res.json(results);
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Recipe API running at http://localhost:${PORT}`);
  });
}

module.exports = app;
// http://localhost:3000