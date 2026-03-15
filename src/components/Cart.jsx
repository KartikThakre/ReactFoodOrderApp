import { useContext } from "react";
import Modal from "./UI/Modal";
import { currencyFormatter } from "../formatting.js";
import CartContext from "../store/CartContext";
import Button from "./UI/Button";
import UserProgressContext from "../store/UserProgressContext";

export function Cart() {
  const cartCtx = useContext(CartContext);

  const userProgressCtx = useContext(UserProgressContext);

  const cartTotal = cartCtx.items.reduce(
    (totalPrize, item) => totalPrize + item.quantity * item.price,
    0
  );

  const handleCloseButton = () => {
    userProgressCtx.hideCart();
  };

  const handleCheckoutButton = () => {
    userProgressCtx.showCheckout()
  }

  return (
    <Modal className="cart" open={userProgressCtx.progress === "cart"}>
      <h2>Your Cart</h2>
      <ul>
        {cartCtx.items.map((item) => (
          <li key={item.id} className="cart-item">
            {item.name}-{item.quantity} * {currencyFormatter.format(item.price)}
            <p className="cart-item-actions">
              <button onClick={() => cartCtx.addItem(item)}>+</button>
              <span>{item.quantity}</span>
              <button onClick={() => cartCtx.removeItem(item.id)}>-</button>
            </p>
          </li>
        ))}
      </ul>
      <p className="cart-total">{currencyFormatter.format(cartTotal)}</p>
      <p className="modal-actions">
        <Button textOnly onClick={handleCloseButton}>
          Close
        </Button>
        {cartCtx.items.length > 0 && (
          <Button onClick={handleCheckoutButton}>Go to Checkout</Button>
        )}
      </p>
    </Modal>
  );
}
