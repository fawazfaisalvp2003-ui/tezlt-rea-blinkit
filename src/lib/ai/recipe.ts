import "server-only";

// TODO(codex): implement the recipe feature in this file only.
//
// What it does: the shopper asks the chat assistant something like "ingredients for paneer butter
// masala for 4". The assistant calls the plan_meal tool (src/lib/ai/shopping-agent.ts), which calls
// planRecipe() below, then searches the shopper's store for each ingredient's search_term and offers
// the in-stock matches. Do not change shopping-agent.ts; it already handles store search and the cart.
//
// How to build it:
// - Use the existing model helper: `chatModel({ effort: "low", maxTokens: 3000 })` from "./model".
// - Get structured output with a zod schema matching RecipePlan:
//   `chatModel(...).withStructuredOutput(schema, { method: "jsonSchema", name: "recipe_plan" })`.
//   Use method "jsonSchema"; Opus 5.5 does not allow forced tool calls.
// - Prompt for home cooking in India: list every ingredient, scaled to `servings`, respecting `diet`.
//
// Rules for the output:
// - search_term: 1-3 words a grocery store would sell, e.g. "paneer", "basmati rice", "garam masala".
//   No quantities or adjectives in it; it is matched against product names.
// - quantity_note: amount for the given servings, e.g. "400 g", "2 medium", "1 tbsp".
// - pantry_staple: true for salt, oil, water, sugar and basic spices most kitchens already have.
// - tip: one short cooking tip.
// - If the dish is not food or is unclear, throw an Error with a short message for the shopper.
//
// Example: planRecipe("paneer butter masala", 4, "veg") →
//   { dish: "Paneer Butter Masala", servings: 4, tip: "Soak cashews for a smoother gravy.",
//     ingredients: [{ item: "Paneer", search_term: "paneer", quantity_note: "400 g", pantry_staple: false }, ...] }

export interface RecipeIngredient {
  item: string;
  search_term: string;
  quantity_note: string;
  pantry_staple: boolean;
}

export interface RecipePlan {
  dish: string;
  servings: number;
  tip: string;
  ingredients: RecipeIngredient[];
}

export async function planRecipe(dish: string, servings: number, diet: string): Promise<RecipePlan> {
  throw new Error(`Recipe planning is not built yet (asked for ${dish}, ${servings} servings, diet: ${diet}).`);
}
