/* ===============================
   MAIN JAVASCRIPT
================================ */

/* ========= HAMBURGER MENU ========= */
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
  nav.style.display = nav.style.display === "block" ? "none" : "block";
});


/* ========= HERO IMAGE CHANGE ========= */
const heroImage = document.getElementById("heroImage");
const defaultHero = "ramen.png"; // original hero image

if(heroImage) {
  document.querySelectorAll(".dish").forEach(dish => {
    dish.addEventListener("click", () => {
      const imgSrc = dish.getAttribute("data-img");
      if (imgSrc && heroImage.src.indexOf(imgSrc) === -1) {
        // Smooth fade effect
        heroImage.style.transition = "opacity 0.3s ease";
        heroImage.style.opacity = 0;

        setTimeout(() => {
          heroImage.src = imgSrc;
          heroImage.style.opacity = 1;
        }, 300);
      }
    });
  });

  // Reset to default hero on double click
  document.querySelector(".hero").addEventListener("dblclick", () => {
    heroImage.src = defaultHero;
  });
}


/* ========= DISH SLIDERS ========= */
document.querySelectorAll(".slider").forEach(slider => {
  const prev = slider.querySelector(".prev");
  const next = slider.querySelector(".next");
  const slides = slider.querySelector(".slides");

  const scrollAmount = 260; // Adjust to match dish width

  if(prev && next){
    prev.addEventListener("click", () => {
      slides.scrollLeft -= scrollAmount;
    });

    next.addEventListener("click", () => {
      slides.scrollLeft += scrollAmount;
    });
  }
});


/* ========= CART FUNCTIONALITY ========= */
let cart = [];
const cartCount = document.querySelector(".cart-count");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// Open/Close Cart Panel
document.querySelector(".cart-icon").addEventListener("click", () => {
  cartPanel.classList.toggle("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartPanel.classList.remove("open");
});

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const dish = e.target.closest(".dish");
    const name = dish.querySelector("h3").textContent;
    const priceText = dish.querySelector(".price").textContent.replace("₱", "");
    const price = parseFloat(priceText);

    // Check if item is already in cart
    const existing = cart.find(item => item.name === name);
    if(existing){
      existing.qty++;
    } else {
      cart.push({name, price, qty:1});
    }

    updateCart();
  });
});

// Remove Item from Cart
function removeItem(name){
  cart = cart.filter(item => item.name !== name);
  updateCart();
}

// Update Cart Display
function updateCart(){
  // Update cart count in header
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;

  // Render cart items in panel
  cartItems.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} (₱${item.price}) x${item.qty} 
                    <button onclick="removeItem('${item.name}')">&times;</button>`;
    cartItems.appendChild(li);
  });

  // Update total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price*item.qty, 0);
  cartTotal.textContent = totalPrice.toFixed(2);
}
