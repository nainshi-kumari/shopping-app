const API_URL = "https://dummyjson.com/products?limit=194";

const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const searchBox = document.getElementById("searchBox");

let allProducts = [];

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.length;
}

async function getProducts() {
    productsContainer.innerHTML = `<h2 class="loading">Loading...</h2>`;

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        allProducts = data.products;
        displayProducts(allProducts);

    } catch (error) {
        productsContainer.innerHTML = `<h2>Failed To Load Products</h2>`;
    }
}

function displayProducts(products) {
    productsContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}">

        <div class="card-content">

        <h3>${product.title}</h3>

        <p class="price">$${product.price}</p>

        <p class="rating">⭐ ${product.rating}</p>

        <button class="btn details-btn">View Details</button>

        <br><br>

        <button class="btn add-cart">Add To Cart</button>

        </div>
        `;

        card.querySelector(".details-btn").addEventListener("click", () => {
            window.location.href = `product.html?id=${product.id}`;
        });

        card.querySelector(".add-cart").addEventListener("click", () => {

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

        productsContainer.appendChild(card);
    });
}

searchBox.addEventListener("input", () => {

    const value = searchBox.value.toLowerCase();

    const filtered = allProducts.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

updateCartCount();
getProducts();