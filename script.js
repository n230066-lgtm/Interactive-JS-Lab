
var canteenName = "Mana Canteen";   // var: global/function scoped
let cartQuantity = 0;               // let: block scoped, can change
const gstRate = 5;                  // const: fixed, cannot reassign
const GST = 0.05, DISCOUNT = 0.10;

function exploreScope() {
  let foodItem = "Masala Dosa";     // function scope
  let price = 60, quantity = 2;
  let blockMsg = "";
  if (true) {                       // block scope
    let discount = 50;
    const gst = 5;
    blockMsg = "Block Scope: discount=₹" + discount + ", gst=" + gst + "%";
    console.log(blockMsg);
  }
  // Lexical scope: inner function uses outer variable
  function cart() {
    let total = 500;
    function displayTotal() { return total; }
    return displayTotal();
  }
  let msg = "Global: " + canteenName + " | var/let/const: " + canteenName + ", cartItems=" + cartQuantity +
    ", gstRate=" + gstRate + "% | Function Scope: " + foodItem + " ₹" + price + " x " + quantity +
    " = ₹" + (price * quantity) + " | " + blockMsg + " | Lexical Scope total = ₹" + cart();
  console.log(msg);
  document.getElementById("scopeOutput").textContent = msg;
}

// ---------- MODULE 2: Functions ----------
function calculateTotal(price, quantity) { return price * quantity; } // declaration, with params + return
const calculateGST = function (amount) { return amount * GST; };       // function expression
const calculateDiscount = (amount) => amount * DISCOUNT;               // arrow function
function welcome() { return "Welcome to " + canteenName; }              // without parameters
function showOrderMessage() { console.log("Order placed successfully"); } // without return

function initApp() { console.log("Canteen Application Initialized"); }
(function () { initApp(); })(); // IIFE - runs immediately

// ---------- Food Data & Cart ----------
const foods = [
  { id:1, name:"Veg Fried Rice", price:80, category:"Main", veg:true, rating:4.3, time:"15 mins", calories:"350 kcal",
    img:"https://b.zmtcdn.com/data/dish_photos/bfd/b295b1a3e34f9dc2c0cb816b1f948bfd.jpeg",
    desc:"Hot wok-tossed rice with carrot, peas, beans and spring onion. Light, tasty and filling." },
  { id:2, name:"Chicken Biryani", price:150, category:"Main", veg:false, rating:4.7, time:"20 mins", calories:"550 kcal",
    img:"https://www.spiceandflame.shop/cdn/shop/files/Sindhi_chicken_biryani_with_potatoes.png?v=1791136917&width=1445",
    desc:"Fragrant basmati rice layered with spicy chicken, fried onions and mint. Served with raita." },
  { id:3, name:"Masala Dosa", price:60, category:"Main", veg:true, rating:4.6, time:"10 mins", calories:"280 kcal",
    img:"https://tindieatz.com/wp-content/uploads/2025/08/MASALA-DOSAI.jpg",
    desc:"Crispy golden dosa filled with potato masala, served with sambar and coconut chutney." },
  { id:4, name:"Grilled Sandwich", price:50, category:"Snack", veg:true, rating:4.2, time:"8 mins", calories:"240 kcal",
    img:"https://static.vecteezy.com/system/resources/thumbnails/002/874/243/small/ham-and-cheese-sandwich-with-egg-and-fries-photo.jpg",
    desc:"Toasted sandwich with melted cheese and fresh veggies, served with fries." },
  { id:5, name:"Fresh Orange Juice", price:40, category:"Drink", veg:true, rating:4.5, time:"5 mins", calories:"110 kcal",
    img:"https://thumbnails.production.thenounproject.com/7Anls40EVELF4F5NtPS-NbU5CSw=/fit-in/0x450/photos.production.thenounproject.com/photos/0b3a812a-34dd-4683-8b1d-b76a9e5c4d61.jpg",
    desc:"Freshly squeezed orange juice, no added sugar. Cool and refreshing." }
];
let cart = []; // let because cart changes

function displayFoods(list) {
  const box = document.getElementById("foodList");
  box.innerHTML = list.length ? "" : "<p>No food found.</p>";
  list.forEach(function (food) {
    const card = document.createElement("div");
    card.className = "food-card";
    card.title = "Double-click to see details";
    card.innerHTML = `<img src="${food.img}" alt="${food.name}">
      <div class="info">
        <span class="badge ${food.veg ? "" : "nonveg"}">${food.veg ? "🟢 Veg" : "🔴 Non-Veg"}</span>
        <h3>${food.name}</h3>
        <p class="rating">⭐ ${food.rating} &nbsp; ⏱ ${food.time}</p>
        <p class="price">₹${food.price}</p>
        <button class="add-btn" data-id="${food.id}">🛒 Add to Cart</button>
        <button class="details-btn" data-id="${food.id}">View Details</button>
      </div>`;
    card.addEventListener("mouseover", () => card.classList.add("highlight"));
    card.addEventListener("mouseout", () => card.classList.remove("highlight"));
    // dblclick event: display full food details
    card.addEventListener("dblclick", function () { showDetails(food.id); });
    box.appendChild(card);
  });
  document.querySelectorAll(".add-btn").forEach(btn =>
    btn.addEventListener("click", function (e) { e.stopPropagation(); addToCart(Number(this.dataset.id)); }));
  document.querySelectorAll(".details-btn").forEach(btn =>
    btn.addEventListener("click", function (e) { e.stopPropagation(); showDetails(Number(this.dataset.id)); }));
}

// ---------- Food Details Popup (dblclick) ----------
let selectedFood = null, modalQuantity = 1;
function showDetails(id) {
  selectedFood = foods.find(f => f.id === id);
  modalQuantity = 1;
  document.getElementById("modalImg").src = selectedFood.img;
  document.getElementById("modalImg").alt = selectedFood.name;
  document.getElementById("modalName").textContent = selectedFood.name;
  document.getElementById("modalMeta").innerHTML =
    (selectedFood.veg ? "🟢 Veg" : "🔴 Non-Veg") + " | " + selectedFood.category +
    " | ⭐ " + selectedFood.rating + " | ⏱ " + selectedFood.time + " | 🔥 " + selectedFood.calories;
  document.getElementById("modalDesc").textContent = selectedFood.desc;
  document.getElementById("modalPrice").textContent = selectedFood.price;
  document.getElementById("modalQty").textContent = modalQuantity;
  document.getElementById("detailsModal").classList.add("open");
  console.log("dblclick: showing details of", selectedFood.name);
}
function closeDetails() { document.getElementById("detailsModal").classList.remove("open"); }

function addToCart(id, qty) { // function with parameters
  qty = qty || 1;
  const food = foods.find(f => f.id === id);
  const item = cart.find(i => i.id === id);
  item ? item.quantity += qty : cart.push({ ...food, quantity: qty });
  cartQuantity += qty;
  console.log("Added to cart:", food.name);
  updateCart();
  // dispatchEvent: notify cart updated (Module 4)
  document.getElementById("cart").dispatchEvent(new Event("itemAdded"));
}

function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}
function removeItem(id) { cart = cart.filter(i => i.id !== id); updateCart(); }

function updateCart() {
  const body = document.getElementById("cartBody");
  body.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    const subtotal = calculateTotal(item.price, item.quantity);
    total += subtotal;
    body.innerHTML += `<tr><td>${item.name}</td><td>₹${item.price}</td>
      <td><button class="qty-btn" onclick="changeQty(${item.id},-1)">-</button>
      ${item.quantity}
      <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button></td>
      <td>₹${subtotal}</td>
      <td><button onclick="removeItem(${item.id})">Remove</button></td></tr>`;
  });
  const discount = calculateDiscount(total);          // arrow function
  const gst = calculateGST(total - discount);         // function expression
  document.getElementById("emptyCart").style.display = cart.length ? "none" : "block";
  document.getElementById("cartTable").style.display = cart.length ? "table" : "none";
  document.getElementById("total").textContent = total.toFixed(2);
  document.getElementById("discount").textContent = discount.toFixed(2);
  document.getElementById("gst").textContent = gst.toFixed(2);
  document.getElementById("finalBill").textContent = (total - discount + gst).toFixed(2);
  console.log("Cart total:", total);
}

// ---------- MODULE 4: Inline handler (called from HTML) ----------
function showMessage() {
  document.getElementById("triggerOutput").textContent = "Inline Event: Welcome to Mana Canteen!";
  console.log("Welcome");
}
function domMessage() {
  document.getElementById("triggerOutput").textContent = "DOM Event Property: Order clicked!";
  console.log("Order clicked");
}

// ---------- MODULE 5: Popup Boxes ----------
function placeOrder() {
  if (!cart.length) { alert("Your cart is empty! Add an item first."); return; }
  const name = prompt("Enter your name:");                 // prompt
  if (!name) { alert("Order cancelled. Name is required."); return; }
  const ok = confirm("Do you want to place the order, " + name + "?"); // confirm
  if (!ok) { console.log("Order Cancelled"); alert("Order Cancelled"); return; }
  const orderId = Math.floor(100 + Math.random() * 900);
  // CustomEvent: notify app that order is placed
  document.dispatchEvent(new CustomEvent("orderPlaced", { detail: { orderId, status: "Success", name } }));
  alert("Order placed successfully! Thank you, " + name + " 🎉"); // alert
  cart = []; cartQuantity = 0; updateCart();
}

// ---------- Connect all buttons after HTML loads ----------
document.addEventListener("DOMContentLoaded", function () {
  console.log("Page is ready");
  document.getElementById("welcome").textContent = welcome() + "!";
  document.getElementById("year").textContent = new Date().getFullYear();
  displayFoods(foods); updateCart(); updateSize();

  // Module 1 & 2 buttons (anonymous functions as callbacks)
  document.getElementById("scopeBtn").addEventListener("click", exploreScope);
  const out = document.getElementById("functionOutput");
  document.getElementById("fnDeclarationBtn").onclick = () => out.textContent = "Function Declaration: calculateTotal(100,2) = ₹" + calculateTotal(100, 2);
  document.getElementById("fnExpressionBtn").onclick = () => out.textContent = "Function Expression: GST on ₹500 = ₹" + calculateGST(500);
  document.getElementById("arrowBtn").onclick = () => out.textContent = "Arrow Function: Discount on ₹500 = ₹" + calculateDiscount(500);
  document.getElementById("anonymousBtn").addEventListener("click", function () {
    out.textContent = "Anonymous Function: Order button clicked"; console.log("Order button clicked");
  });
  document.getElementById("iifeBtn").onclick = () => { (function(){ out.textContent = "IIFE: Canteen Application Initialized"; })(); };

  // Module 3: Mouse events
  const box = document.getElementById("mouseBox"), eOut = document.getElementById("eventOutput");
  box.addEventListener("click", () => eOut.textContent = "click: Item added to cart (demo)");
  box.addEventListener("dblclick", () => eOut.textContent = "dblclick: Food item details shown");
  box.addEventListener("mouseover", () => box.classList.add("highlight"));
  box.addEventListener("mouseout", () => box.classList.remove("highlight"));
  box.addEventListener("mousedown", () => eOut.textContent = "mousedown: Button pressed");
  box.addEventListener("mouseup", () => eOut.textContent = "mouseup: Button released");
  box.addEventListener("mousemove", e => document.getElementById("mousePos").textContent = e.offsetX + ", " + e.offsetY);
  document.getElementById("testMouseBtn").onclick = () => eOut.textContent = "Use the orange box above for mouse events.";
  document.getElementById("testKeyboardBtn").onclick = () => { document.getElementById("searchInput").focus(); eOut.textContent = "Type in search box - keydown/keyup/input will run."; };
  document.getElementById("testFormBtn").onclick = () => eOut.textContent = "Fill the form above and submit it.";

  // Keyboard + search (input & keyup) + category (change)
  const search = document.getElementById("searchInput");
  search.addEventListener("input", function () { filterFoods(); console.log("Search:", this.value); });
  search.addEventListener("keyup", filterFoods);
  document.getElementById("category").addEventListener("change", filterFoods);
  document.addEventListener("keydown", e => document.getElementById("keyOutput").textContent = e.key);
  function filterFoods() {
    const text = search.value.toLowerCase(), cat = document.getElementById("category").value;
    displayFoods(foods.filter(f => f.name.toLowerCase().includes(text) && (cat === "All" || f.category === cat)));
  }

  // Form events: submit, focus, blur, input
  const nameInput = document.getElementById("customerName");
  nameInput.addEventListener("focus", () => eOut.textContent = "focus: Name field highlighted");
  nameInput.addEventListener("blur", () => eOut.textContent = nameInput.value ? "blur: Hello " + nameInput.value : "blur: Please enter your name");
  document.getElementById("quantity").addEventListener("input", function () { console.log("Quantity:", this.value); });
  document.getElementById("orderForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload
    eOut.textContent = "submit: Order form submitted by " + (nameInput.value || "Guest") +
      ", Category: " + document.getElementById("category").value +
      ", Quantity: " + document.getElementById("quantity").value;
  });

  // Module 4: DOM property, add/removeEventListener, click(), CustomEvent
  const domBtn = document.getElementById("domBtn");
  domBtn.onclick = domMessage; // DOM event property
  document.getElementById("removeBtn").addEventListener("click", function () {
    domBtn.onclick = null; // remove handler (same idea as removeEventListener)
    domBtn.removeEventListener("click", domMessage);
    document.getElementById("triggerOutput").textContent = "Event listener removed. DOM button will not work now.";
  });
  document.getElementById("triggerBtn").addEventListener("click", () => domBtn.click()); // click()
  document.getElementById("autoAddBtn").addEventListener("click", () => {
    const first = document.querySelector(".add-btn");
    if (first) first.click(); // automatically add first item
  });
  document.getElementById("customBtn").addEventListener("click", () =>
    document.dispatchEvent(new CustomEvent("orderPlaced", { detail: { orderId: 101, status: "Success", name: "Demo" } })));
  document.getElementById("cart").addEventListener("itemAdded", () => console.log("Cart updated"));
  document.addEventListener("orderPlaced", e => {
    console.log("Custom Event orderPlaced:", e.detail);
    document.getElementById("triggerOutput").textContent =
      "Custom Event: Order " + e.detail.orderId + " - " + e.detail.status + " (" + e.detail.name + ")";
  });

  // Module 5: Popups
  document.getElementById("alertBtn").onclick = () => alert("Order placed successfully!");
  document.getElementById("confirmBtn").onclick = () => {
    const result = confirm("Do you want to place the order?");
    document.getElementById("popupOutput").textContent = result ? "Order Confirmed" : "Order Cancelled";
    console.log(result ? "Order Confirmed" : "Order Cancelled");
  };
  document.getElementById("promptBtn").onclick = () => {
    const customerName = prompt("Enter your name:");
    document.getElementById("popupOutput").textContent = customerName ? "Customer Name: " + customerName : "No name entered";
    console.log(customerName);
  };

  // Details popup buttons
  document.getElementById("closeModal").onclick = closeDetails;
  document.getElementById("detailsModal").addEventListener("click", function(e){ if(e.target===this) closeDetails(); });
  document.getElementById("modalPlus").onclick = () => document.getElementById("modalQty").textContent = ++modalQuantity;
  document.getElementById("modalMinus").onclick = () => { if(modalQuantity>1) document.getElementById("modalQty").textContent = --modalQuantity; };
  document.getElementById("modalAddBtn").onclick = () => { addToCart(selectedFood.id, modalQuantity); closeDetails(); alert(selectedFood.name + " added to cart 🛒"); };
  document.getElementById("modalOrderBtn").onclick = () => { addToCart(selectedFood.id, modalQuantity); closeDetails(); placeOrder(); };

  document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);
  document.getElementById("topBtn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
});

// Window events: load, resize, scroll
window.addEventListener("load", () => console.log("Window loaded - Mana Canteen ready"));
function updateSize() { document.getElementById("windowSize").textContent = innerWidth + " x " + innerHeight; }
window.addEventListener("resize", updateSize);
window.addEventListener("scroll", () =>
  document.getElementById("topBtn").style.display = scrollY > 300 ? "block" : "none");
