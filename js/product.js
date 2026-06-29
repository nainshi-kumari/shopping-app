const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const productContainer = document.getElementById("productDetails");
const cartCount = document.getElementById("cartCount");

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.length;
}

async function getProduct() {

    try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        const product = await response.json();

        displayProduct(product);

    } catch (error) {
        productContainer.innerHTML = `<h2>Product Not Found</h2>`;
    }
}

function displayProduct(product) {

    productContainer.innerHTML = `
    <div class="product-details">

    <img src="${product.thumbnail}" alt="${product.title}">

    <div class="details">

    <h2>${product.title}</h2>

    <p>${product.description}</p>

    <p><strong>Brand:</strong> ${product.brand}</p>

    <p><strong>Stock:</strong> ${product.stock}</p>

    <h2 class="price-big">$${product.price}</h2>

    <button class="btn" id="addCart">Add To Cart</button>

    </div>

    </div>
    `;

    document.getElementById("addCart").addEventListener("click", () => {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const exists = cart.find(item => item.id === product.id);

        if (!exists) {
            cart.push({
                ...product,
                quantity: 1
            });

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();

            alert("Added To Cart");
        }
    });
}

updateCartCount();
getProduct();