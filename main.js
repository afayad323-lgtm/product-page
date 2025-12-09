//open menu
let menuIcon = document.querySelector(".mobile-logo img");
let nav = document.querySelector("nav");

menuIcon.addEventListener("click", function () {
  nav.classList.toggle("show");
});

//count
let countSpan = document.querySelector(".count");
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");

let count = 0;

plus.addEventListener("click", function () {
  count++;
  countSpan.textContent = count;
});

minus.addEventListener("click", function () {
  if (count > 0) {
    count--;
    countSpan.textContent = count;
  }
});

//add to cart
let title = document.querySelector(".title");
let price = document.querySelector(".price");

let add = document.querySelector(".add-btn");

add.addEventListener("click", () => {
  let priceValue = Number(price.textContent.replace("$", ""));
  let quantity = Number(countSpan.textContent);
  let totalPrice = priceValue * quantity;

  if (quantity === 0) {
    alert("enter a valid quantity");
    return;
  }

  let product = {
    title: title.textContent,
    price: priceValue,
    quantity: quantity,
    total: totalPrice,
  };
  localStorage.setItem("product", JSON.stringify(product));
});

//cart

let cartIcon = document.querySelector(".cart-icon");
let cart = document.querySelector(".cart");
let cartDetails = document.querySelector(".cart-details");

cartIcon.addEventListener("click", () => {
  cart.classList.toggle("show");
  let savedProduct = JSON.parse(localStorage.getItem("product"));

  if (!savedProduct) {
    cartDetails.innerHTML = "<p>Your cart is empty</p>";
    return;
  }

  cartDetails.innerHTML = `
    <p><strong>${savedProduct.title}</strong></p>
    <p>Price: $${savedProduct.price}</p>
    <p>Quantity: ${savedProduct.quantity}</p>
    <p><b>Total: $${savedProduct.total}</b></p>
    <button class='confirm'>Confirm</button>
    <button class='cancel'>Cancel</button>

  `;

  let confirmBtn = document.querySelector(".confirm");
  let cancelBtn = document.querySelector(".cancel");

  confirmBtn.addEventListener("click", () => {
    alert("Your order is confirmed");
    cart.classList.remove("show");
    localStorage.removeItem("product");
    count = 0;
    countSpan.textContent = 0;
  });

  cancelBtn.addEventListener("click", () => {
    localStorage.removeItem("product");
    cartDetails.innerHTML = "<p>Your cart is empty</p>";
    count = 0;
    countSpan.textContent = 0;
  });
});

let mainImg = document.querySelector(".main-img");
let thumbs = document.querySelectorAll(".thumb");

thumbs.forEach((img, index) => {
  img.addEventListener("click", () => {
    let index = Number(img.getAttribute("data-index"));
    currentIndex = index + 1;
    mainImg.src = `ecommerce-product-page-main/images/image-product-${currentIndex}.jpg`;

    thumbs.forEach((t) => t.classList.remove("active"));

    img.classList.add("active");
  });
});

let lightbox = document.querySelector(".lightbox");
let lightboxMain = document.querySelector(".lightbox-main");
let lbThumbs = document.querySelectorAll(".lb-thumb");
let closeLightbox = document.querySelector(".close-lightbox");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");

let currentIndex = 1;
mainImg.addEventListener("click", () => {
  lightbox.classList.add("show");
  lightboxMain.src = `ecommerce-product-page-main/images/image-product-${currentIndex}.jpg`;
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

lbThumbs.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index + 1;
    lightboxMain.src = `ecommerce-product-page-main/images/image-product-${currentIndex}.jpg`;

    lbThumbs.forEach((t) => t.classList.remove("active"));
    img.classList.add("active");
  });
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex > 4) currentIndex = 1;
  lightboxMain.src = `ecommerce-product-page-main/images/image-product-${currentIndex}.jpg`;

  lbThumbs.forEach((t) => t.classList.remove("active"));
  lbThumbs[currentIndex - 1].classList.add("active");
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 1) currentIndex = 4;
  lightboxMain.src = `ecommerce-product-page-main/images/image-product-${currentIndex}.jpg`;

  lbThumbs.forEach((t) => t.classList.remove("active"));
  lbThumbs[currentIndex - 1].classList.add("active");
});
