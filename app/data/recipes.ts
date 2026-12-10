export function getRecipe(id: string): Recipe | undefined {
    return recipes.find((recipe) => recipe.id === Number(id));
}
export type Recipe = {
    id: number,
    title: string,
    cuisine: string,
    minutes: number,
    ingredients: string[];
    steps: string[];
}

export const recipes: Recipe[] = [
    {
        id: 1,
        title: "Cheese Pepper Pizza",
        cuisine: "American",
        minutes: 120,
        ingredients: [
            "1/2 cup pizza sauce",
            "1 1/2 cups shredded mozzarella cheese",
            "1/4 cup sliced black olives",
            "1/4 cup sliced green bell peppers",
            "1/4 cup sliced red onions",
            "1/4 cup sliced mushrooms",
            "1/4 teaspoon crushed red pepper flakes",
            "1/4 teaspoon dried oregano"
        ],
        steps: [
            "Preheat oven to 475°F (245°C).",
            "Roll out pizza dough on a floured surface.",
            "Spread pizza sauce evenly over the dough.",
            "Sprinkle shredded mozzarella cheese over the sauce.",
            "Add sliced black olives, green bell peppers, red onions, and mushrooms on top of the cheese.",
            "Sprinkle crushed red pepper flakes and dried oregano over the toppings.",
            "Bake in preheated oven for 12-15 minutes or until the crust is golden brown and the cheese is bubbly.",
            "Remove from oven and let it cool for a few minutes before slicing and serving with fresh basil."
        ]
    },
    {
        id: 2,
        title: "Neapolitan Pizza",
        cuisine: "Italian",
        minutes: 120,
        ingredients: [
            "1/2 cup pizza sauce",
            "1 1/2 cups shredded mozzarella cheese",
            "1/4 cup sliced black olives",
            "1/4 cup sliced green bell peppers",
            "1/4 cup sliced red onions",
            "1/4 cup sliced mushrooms",
            "1/4 teaspoon crushed red pepper flakes",
            "1/4 teaspoon dried oregano"
        ],
        steps: [
            "Preheat oven to 475°F (245°C).",
            "Roll out pizza dough on a floured surface.",
            "Spread pizza sauce evenly over the dough.",
            "Sprinkle shredded mozzarella cheese over the sauce.",
            "Add sliced black olives, green bell peppers, red onions, and mushrooms on top of the cheese.",
            "Sprinkle crushed red pepper flakes and dried oregano over the toppings.",
            "Bake in preheated oven for 12-15 minutes or until the crust is golden brown and the cheese is bubbly.",
            "Remove from oven and let it cool for a few minutes before slicing and serving with fresh basil."
        ]
    },
    {
        id: 3,
        title: "Big Mac",
        cuisine: "American",
        minutes: 60,
        ingredients: [
            "1 hamburger bun",
            "1 beef patty",
            "lettuce",
            "tomato",
            "onion",
            "pickles",
            "ketchup",
            "mustard"
        ],
        steps: [
            "Preheat grill to medium-high heat.",
            "Place beef patty on the grill and cook for 3-4 minutes on each side or until desired doneness is reached.",
            "Toast hamburger bun on the grill for about 30 seconds.",
            "Assemble the burger by placing the cooked beef patty on the bottom half of the toasted bun.",
            "Add lettuce, tomato, onion, and pickles on top of the beef patty.",
            "Squeeze ketchup and mustard on top of the vegetables.",
            "Place the top half of the toasted bun on the burger."
        ]
    },
    {
        id: 4,
        title: "Coleslaw",
        cuisine: "Dutch",
        minutes: 45,
        ingredients: [
            "2 cups shredded cabbage",
            "1 cup shredded carrots",
            "1/2 cup mayonnaise",
            "1 tablespoon vinegar",
            "1 teaspoon sugar",
            "1/2 teaspoon salt"
        ],
        steps: [
            "In a large bowl, combine shredded cabbage and carrots.",
            "In a small bowl, whisk together mayonnaise, vinegar, sugar, and salt.",
            "Pour the dressing over the vegetables and toss to coat.",
            "Refrigerate for at least 30 minutes before serving with added sesame seeds and/or grilled chicken."
        ]
    }

]