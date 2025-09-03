document.addEventListener("DOMContentLoaded", () => {
  const cartList = document.querySelector(".cart-list");
  const cartTotal = document.querySelector(".cart-total");
  const checkoutBtn = document.querySelector(".checkout-btn");
  const pickupInput = document.querySelector("#pickup-time");
  let total = 0;

  // Add to Cart functionality
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      // Remove "No items yet."
      if (cartList.children.length === 1 && cartList.firstChild.textContent === "No items yet.") {
        cartList.innerHTML = "";
      }

      // Check if item exists
      let existingItem = [...cartList.querySelectorAll("li")].find(li =>
        li.dataset.name === name
      );

      if (existingItem) {
        let qty = parseInt(existingItem.dataset.qty, 10) + 1;
        existingItem.dataset.qty = qty;
        existingItem.querySelector(".item-text").textContent = `${name} x${qty} - $${price.toFixed(2)}`;
      } else {
        const li = document.createElement("li");
        li.dataset.name = name;
        li.dataset.qty = 1;
        li.dataset.price = price;
        li.innerHTML = `
          <span class="item-text">${name} x1 - $${price.toFixed(2)}</span>
          <button class="remove-btn">Remove</button>
        `;

        li.querySelector(".remove-btn").addEventListener("click", () => {
          total -= price * parseInt(li.dataset.qty, 10);
          cartList.removeChild(li);
          updateTotal();
        });

        cartList.appendChild(li);
      }

      total += price;
      updateTotal();
    });
  });

  function updateTotal() {
    if (cartList.children.length === 0) {
      cartList.innerHTML = `<li>No items yet.</li>`;
      total = 0;
    }
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
  }

  // Checkout button
  checkoutBtn.addEventListener("click", () => {
    // Check if cart is empty
    if (
      cartList.children.length === 0 ||
      (cartList.children.length === 1 && cartList.firstChild.textContent === "No items yet.")
    ) {
      alert("Your cart is empty! Please add some items.");
      return;
    }

    // Check if pickup time is entered
    if (!pickupInput.value.trim()) {
      alert("Please select a pickup time before checking out.");
      pickupInput.focus();
      return;
    }

    alert(`✅ Thank you for your order!\n\nTotal: $${total.toFixed(2)}\nPickup Time: ${pickupInput.value}`);

    // Reset cart
    cartList.innerHTML = `<li>No items yet.</li>`;
    total = 0;
    updateTotal();
    pickupInput.value = "";
  });
});

