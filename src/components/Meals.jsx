import { useContext, useEffect, useState } from "react";
import { currencyFormatter } from "../formatting.js";
import Button from "./UI/Button.jsx";
import CartContext from "../store/CartContext.jsx";

export default function Meals() {
  const cartCtx = useContext(CartContext);
  function handleAddMealsToCart(item) {
    cartCtx.addItem(item);
  }
  const [loadedMeals, setLoadedMeals] = useState([]);

  useEffect(() => {
    async function fetchMeals() {
      const response = await fetch("http://localhost:3000/meals");
      const mealsData = await response.json();
      console.log(mealsData);
      setLoadedMeals(mealsData);
    }
    fetchMeals();
  }, []);

  return (
    <ul id="meals">
      {loadedMeals.map((meal) => (
        <li className="meal-item" key={meal.id}>
          <article>
            <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
            <div>
              <h3>{meal.name}</h3>
              <p className="meal-item-price">
                {currencyFormatter.format(meal.price)}
              </p>
              <p className="meal-item-description">{meal.description}</p>
            </div>
            <p className="meal-item-actions">
              <Button onClick={() => handleAddMealsToCart(meal)}>
                Add to Cart
              </Button>
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
