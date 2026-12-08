import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { initialCookingLog, initialRecipes, type DayMeals, type MealKey, type Recipe } from './data';

type RecipeStore = {
  recipes: Recipe[];
  addRecipe: (recipe: Recipe) => void;
  updateRecipe: (recipe: Recipe) => void;
  toggleFavorite: (recipeId: string) => void;
  getRecipe: (recipeId: string) => Recipe | undefined;
  cookingLog: Record<string, DayMeals>;
  logCooking: (dateIso: string, meal: MealKey, recipeId: string) => void;
};

const RecipeContext = createContext<RecipeStore | null>(null);

const emptyDay: DayMeals = { breakfast: [], lunch: [], dinner: [] };

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [cookingLog, setCookingLog] = useState<Record<string, DayMeals>>(initialCookingLog);

  const value = useMemo<RecipeStore>(
    () => ({
      recipes,
      addRecipe: (recipe) => setRecipes((current) =>
        current.some((item) => item.id === recipe.id) ? current : [recipe, ...current],
      ),
      updateRecipe: (updatedRecipe) =>
        setRecipes((current) =>
          current.map((recipe) => (recipe.id === updatedRecipe.id ? updatedRecipe : recipe)),
        ),
      toggleFavorite: (recipeId) =>
        setRecipes((current) =>
          current.map((recipe) =>
            recipe.id === recipeId ? { ...recipe, favorite: !recipe.favorite } : recipe,
          ),
        ),
      getRecipe: (recipeId) => recipes.find((recipe) => recipe.id === recipeId),
      cookingLog,
      logCooking: (dateIso, meal, recipeId) =>
        setCookingLog((current) => {
          const day = current[dateIso] ?? emptyDay;
          if (day[meal].includes(recipeId)) {
            return current;
          }
          return { ...current, [dateIso]: { ...day, [meal]: [...day[meal], recipeId] } };
        }),
    }),
    [recipes, cookingLog],
  );

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
}

export function useRecipes() {
  const store = useContext(RecipeContext);
  if (!store) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return store;
}
