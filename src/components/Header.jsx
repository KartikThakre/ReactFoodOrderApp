import { useContext } from "react";
import logoimg from "../assets/logo.jpg";
import Button from "./UI/Button";
import CartContext from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";

export default function Header() {
  const cartCtx = useContext(CartContext);

  const userProgressCtx = useContext(UserProgressContext);

  const totalCartItems = cartCtx.items.reduce((totalNumOfItems, item) => {
    return totalNumOfItems + item.quantity;
  }, 0);

  const handleCartButton = () => {
    userProgressCtx.showCart();
  };

  return (
    <header id="main-header">
      <div id="title">
        <img src={logoimg} alt="Restro Img" />
        <h1>ReactFood</h1>
      </div>
      <nav>
        <Button textOnly onClick={handleCartButton}>
          Cart ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}
