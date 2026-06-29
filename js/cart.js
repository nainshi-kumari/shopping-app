const cartItems = document.getElementById("cartItems");
const billSummary = document.getElementById("billSummary");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `<h2>Cart Empty</h2>`;
        billSummary.innerHTML = "";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">

        <img src="${item.thumbnail}">

        <div class="cart-info">

        <h3>${item.title}</h3>

        <p>$${item.price}</p>

        <p>
        <button class="qty-btn" onclick="decreaseQty(${index})">-</button>

        ${item.quantity}

        <button class="qty-btn" onclick="increaseQty(${index})">+</button>
        </p>

        </div>

        <button class="remove-btn" onclick="removeItem(${index})">
        Remove
        </button>

        </div>
        `;
    });

    let discount = total * 0.10;
    let grandTotal = total - discount;

    billSummary.innerHTML = `
    <div class="summary">

    <h2>Bill Summary</h2>

    <p>Total: $${total.toFixed(2)}</p>

    <p>Discount: $${discount.toFixed(2)}</p>

    <h2>Grand Total: $${grandTotal.toFixed(2)}</h2>

    </div>
    `;
}

function increaseQty(index) {
    cart[index].quantity++;
    saveCart();
    displayCart();
}

function decreaseQty(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

displayCart();