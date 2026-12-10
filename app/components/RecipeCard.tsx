// app/components/RecipeCard.tsx
import type { Recipe } from "../data/recipes";
import Link from "next/link";



export default function RecipeCard({ recipe }: { recipe: Recipe }) {
    return (
        <div className="card">
            <h3>{recipe.title}</h3>
            <Link href={`/recipe/${recipe.id}`} className="card">
                <span>⏱ {recipe.minutes} min</span>
                <span>{recipe.cuisine}</span>
            </Link>
        </div>
    );
}