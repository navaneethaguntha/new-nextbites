import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";
export function generateStaticParams() {
    return recipes.map((recipe) => ({ id: recipe.id }));
}
export default async function RecipePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const recipe = getRecipe(id);
    if (!recipe) notFound();   // no such recipe → 404
    return (
        <div>
            <h1>{recipe.title}</h1>
            <p>Ready in {recipe.minutes} minutes</p>
            <h2>Ingredients</h2>
            <ul>
                {recipe.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>
            <h2>Steps</h2>
            <ol>
                {recipe.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ol>
        </div>
    );
}