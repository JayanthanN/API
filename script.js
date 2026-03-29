let allProducts = [];

async function getProducts() {
  try {
    document.getElementById("loader").style.display = "block";

    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    allProducts = data;

    displayProducts(data);

    document.getElementById("loader").style.display = "none";
  } catch (err) {
    document.getElementById("error").innerText = "Error loading data";
  }
}

getProducts();

function displayProducts(products) {
  let container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    let card = document.createElement("div");

    card.innerHTML = `
    
      <img src="${p.image}" width="100">
      <h3>${p.title.slice(0, 20)}</h3>
      <p>${p.description.slice(0, 45)}</p>
      <button>₹ ${p.price}</button>
      <button onclick="viewDetails(${p.id})">View More</button>
    
    `;

    card.style.border = "1px solid #bab6b6";
    card.style.padding = "10px";
    card.style.borderRadius = "10px";

    container.appendChild(card);
  });
}

document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();

  let filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  displayProducts(filtered);
});

function sortLow() {
  let sorted = [...allProducts].sort((a, b) => a.price - b.price);
  displayProducts(sorted);
}

function sortHigh() {
  let sorted = [...allProducts].sort((a, b) => b.price - a.price);
  displayProducts(sorted);
}

document.getElementById("category").addEventListener("change", function () {
  let value = this.value;

  if (value === "all") {
    displayProducts(allProducts);
  } else {
    let filtered = allProducts.filter(p => p.category === value);
    displayProducts(filtered);
  }
});

function viewDetails(id) {
  let product = allProducts.find(p => p.id === id);

  alert(`
    Title: ${product.title}
    Description: ${product.description}
    Price: ${product.price}
  `);
}