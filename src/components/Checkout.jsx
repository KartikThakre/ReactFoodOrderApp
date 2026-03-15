import Modal from "./UI/Modal";
import { useContext } from "react";
import { currencyFormatter } from "../formatting.js";
import CartContext from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";
import Button from "./UI/Button";

export default function Checkout() {
  const cartCtx = useContext(CartContext);

  const userProgressCtx = useContext(UserProgressContext);

  const cartTotal = cartCtx.items.reduce(
    (totalPrize, item) => totalPrize + item.quantity * item.price,
    0
  );

  const totalCartItems = cartCtx.items.reduce((totalNumOfItems, item) => {
    return totalNumOfItems + item.quantity;
  }, 0);

  function handleCloseButton() {
    userProgressCtx.hideCheckout();
  }

  const handleSubmitOrder = () => {
    alert("Your Order Has been Placed Successfully!!!");
    cartCtx.clearCart && cartCtx.clearCart();
    userProgressCtx.hideCheckout();
  }

  function handleSubmit(event) {
    event.preventDefault();

    const fd = new FormData(event.target);
    const customerData = Object.fromEntries(fd.entries());

    console.log(customerData);

    fetch('http://localhost:3000/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        order: {
          items: cartCtx.items,
          customer: customerData
        },
      }),
    })
    .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok ' + response.statusText);
        }
        return response.json();
      })
      .then(data => {
        console.log('Success:', data);
        cartCtx.clearCart && cartCtx.clearCart();
        userProgressCtx.hideCheckout();
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }

  return (
    <Modal open={userProgressCtx.progress === "checkout"}>
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <p>Total Amount : {currencyFormatter.format(cartTotal)}</p>
        <p className="control">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="street">Street</label>
          <input type="text" id="street" name="street" required />

          <label htmlFor="city">City</label>
          <input type="text" id="city" name="city" required />

          <label htmlFor="postalcode">Postal Code</label>
          <input type="text" id="postalcode" name="postalcode" required />
        </p>

        <p className="modal-actions">
          <Button type="button" textOnly onClick={handleCloseButton}>
            Close
          </Button>
          <Button type="submit">Submit Order</Button>
        </p>
      </form>
    </Modal>
  );
}
