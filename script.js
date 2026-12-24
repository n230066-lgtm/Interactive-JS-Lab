/* Campus Canteen — all JavaScript concepts and ordering logic */
"use strict";

const canteenName = "Campus Canteen";
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;
let cart = [];
let activeCategory = "All";
let toastTimer;

// Food catalogue. Prices are sample campus-canteen prices in Indian rupees.
const foodItems = [
  {id:1,name:"Idli (2 pcs)",category:"Tiffins",price:35,description:"Soft steamed idlis with chutney and sambar.",image:"https://images.unsplash.com/photo-1589301760014-d929f3979DBC?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Puri (2 pcs)",category:"Tiffins",price:45,description:"Fluffy puris served with potato masala.",image:"https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Plain Dosa",category:"Tiffins",price:50,description:"Crispy golden dosa with chutney and sambar.",image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Masala Dosa",category:"Tiffins",price:65,description:"Golden dosa filled with spiced potato masala.",image:"https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Onion Dosa",category:"Tiffins",price:60,description:"Crisp dosa topped with onions and herbs.",image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Veg Fried Rice",category:"Fast Food",price:80,description:"Wok-tossed rice with fresh vegetables.",image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Veg Burger",category:"Fast Food",price:75,description:"A veggie patty, crisp lettuce and house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Chicken Biryani",category:"Fast Food",price:150,description:"Fragrant rice with flavourful chicken masala.",image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80"},
  {id:9,name:"Veg Pizza",category:"Fast Food",price:120,description:"Cheesy pizza topped with colourful vegetables.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"},
  {id:10,name:"Chocolate Brownie",category:"Desserts",price:60,description:"Rich chocolate brownie, soft in the centre.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
  {id:11,name:"Vanilla Ice Cream",category:"Desserts",price:45,description:"Creamy vanilla ice cream scoop.",image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80"},
  {id:12,name:"Chocolate Cake",category:"Desserts",price:75,description:"Moist chocolate cake with a smooth ganache.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"},
  {id:13,name:"Gulab Jamun (2 pcs)",category:"Desserts",price:40,description:"Warm syrup-soaked Indian sweet dumplings.",image:"https://images.unsplash.com/photo-1666190092159-3e9a7f6c2c8b?auto=format&fit=crop&w=700&q=80"},
  {id:14,name:"French Fries",category:"Snacks",price:50,description:"Crispy salted potato fries.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"},
  {id:15,name:"Samosa (2 pcs)",category:"Snacks",price:30,description:"Crispy pastry filled with spiced potato.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"},
  {id:16,name:"Veg Puff",category:"Snacks",price:25,description:"Flaky baked puff with savoury vegetable filling.",image:"https://images.unsplash.com/photo-1608198093002-ad4e005484df?auto=format&fit=crop&w=700&q=80"},
  {id:17,name:"Fresh Lime Soda",category:"Snacks",price:35,description:"Refreshing lime drink, sweet or salted.",image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=80"}
];

const money = amount => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(amount);
const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");
const toast = document.getElementById("toast");

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2600);
}

// Function declaration: reusable subtotal calculation.
function calculateItemSubtotal(price, quantity){
  return price * quantity;
}

// Function without parameters and without an explicit return value.
function welcomeStudent(){
  console.log("Welcome to Campus Canteen!");
}

// Function expression: GST calculation.
const calculateGST = function(amount){
  return amount * GST_RATE;
};

// Arrow function: discount calculation.
const calculateDiscount = amount => amount * DISCOUNT_RATE;

// Anonymous function is used below as an event callback.
// IIFE: initialize the application immediately.
(function initializeCampusCanteen(){
  console.log(`${canteenName} initialized.`);
  document.getElementById("year").textContent = new Date().getFullYear();
  renderFoodItems();
  renderCart();
  setupNavigation();
  console.log("IIFE executed: menu and cart initialized.");
})();

function setupNavigation(){
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click",function(){
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
}

function renderFoodItems(){
  const query = document.getElementById("foodSearch").value.trim().toLowerCase();
  const visibleItems = foodItems.filter(item=>
    (activeCategory==="All" || item.category===activeCategory) &&
    (item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query))
  );
  foodGrid.innerHTML = "";
  if(!visibleItems.length){
    foodGrid.innerHTML = '<div class="no-results">No matching food items. Try another search.</div>';
    return;
  }
  visibleItems.forEach(item=>{
    const card = document.createElement("article");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-photo">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80'">
        <span class="food-category">${item.category}</span>
      </div>
      <div class="food-details">
        <h3>${item.name}</h3><p>${item.description}</p>
        <div class="food-bottom"><span class="food-price">${money(item.price)}</span>
        <button class="add-btn" type="button" data-add="${item.id}">+ ADD</button></div>
      </div>`;
    foodGrid.appendChild(card);
  });
}

function setCategory(category){
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip.dataset.filter===category));
  document.getElementById("menuTitle").innerHTML = category==="All" ? 'Explore the <em>menu.</em>' : `${category} <em>menu.</em>`;
  renderFoodItems();
  document.getElementById("menuSection").scrollIntoView({behavior:"smooth",block:"start"});
}

// Single click selects a category; double click opens the full category menu.
document.querySelectorAll(".category-card").forEach(card=>{
  card.addEventListener("click",function(){
    document.querySelectorAll(".category-card").forEach(c=>c.classList.remove("selected"));
    this.classList.add("selected");
    showToast(`${this.dataset.category} selected — double-click to view its items.`);
  });
  card.addEventListener("dblclick",function(){
    setCategory(this.dataset.category);
  });
});

document.getElementById("filterRow").addEventListener("click",event=>{
  const chip = event.target.closest(".filter-chip");
  if(chip) setCategory(chip.dataset.filter);
});
document.getElementById("foodSearch").addEventListener("input",renderFoodItems);
foodGrid.addEventListener("click",function(event){
  const button = event.target.closest("[data-add]");
  if(button) addToCart(Number(button.dataset.add));
});

function addToCart(itemId){
  const item = foodItems.find(food=>food.id===itemId);
  if(!item) return;
  const existing = cart.find(entry=>entry.id===itemId);
  if(existing) existing.quantity += 1;
  else cart.push({...item,quantity:1});
  renderCart();
  showToast(`${item.name} added to your cart.`);
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

function updateQuantity(itemId,change){
  const entry = cart.find(item=>item.id===itemId);
  if(!entry) return;
  entry.quantity += change;
  if(entry.quantity<=0) cart = cart.filter(item=>item.id!==itemId);
  renderCart();
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

function removeCartItem(itemId){
  cart = cart.filter(item=>item.id!==itemId);
  renderCart();
  showToast("Item removed from cart.");
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

function renderCart(){
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  document.getElementById("navCartCount").textContent = count;
  document.getElementById("cartCountLabel").textContent = `${count} item${count===1?"":"s"}`;
  if(!cart.length){
    cartItems.innerHTML = '<div class="empty-cart"><span>🛍️</span><strong>Your cart is waiting</strong><p>Add something delicious from the menu.</p><a href="#categories" class="text-link">Browse categories ↗</a></div>';
  }else{
    cartItems.innerHTML = cart.map(item=>`
      <div class="cart-row">
        <div class="cart-product"><img src="${item.image}" alt="${item.name}"><div><strong>${item.name}</strong><small>${money(item.price)} each</small></div></div>
        <div class="quantity-control">
          <button type="button" data-minus="${item.id}" aria-label="Decrease ${item.name}">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-plus="${item.id}" aria-label="Increase ${item.name}">+</button>
        </div>
        <strong class="row-subtotal">${money(calculateItemSubtotal(item.price,item.quantity))}</strong>
        <button class="remove-btn" type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
      </div>`).join("");
  }
  const subtotal = cart.reduce((sum,item)=>sum+calculateItemSubtotal(item.price,item.quantity),0);
  const gst = calculateGST(subtotal);
  const discount = calculateDiscount(subtotal);
  const total = subtotal + gst - discount;
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("gst").textContent = money(gst);
  document.getElementById("discount").textContent = `−${money(discount)}`;
  document.getElementById("grandTotal").textContent = money(total);
}

cartItems.addEventListener("click",event=>{
  const minus = event.target.closest("[data-minus]");
  const plus = event.target.closest("[data-plus]");
  const remove = event.target.closest("[data-remove]");
  if(minus) updateQuantity(Number(minus.dataset.minus),-1);
  if(plus) updateQuantity(Number(plus.dataset.plus),1);
  if(remove) removeCartItem(Number(remove.dataset.remove));
});

document.getElementById("clearCartBtn").addEventListener("click",()=>{
  cart = []; renderCart(); showToast("Cart cleared.");
});

// Variables and scope demonstration.
document.getElementById("scopeBtn").addEventListener("click",function(){
  var legacyCounter = 1;
  let currentQuantity = cart.reduce((sum,item)=>sum+item.quantity,0);
  const fixedGST = GST_RATE;
  let output = `var: legacyCounter = ${legacyCounter}\nlet: current cart quantity = ${currentQuantity}\nconst: GST rate = ${fixedGST*100}%\nGlobal scope: canteenName = ${canteenName}\n`;
  function functionScopeDemo(){
    let temporaryBill = 500;
    output += `Function scope: temporaryBill = ₹${temporaryBill}\n`;
  }
  functionScopeDemo();
  if(true){
    let blockDiscount = 50;
    const blockTax = 5;
    output += `Block scope: discount = ₹${blockDiscount}, tax = ${blockTax}%\n`;
  }
  function outerCart(){
    let cartTotal = 440;
    function innerDisplay(){
      return `Lexical scope: inner function can access outer cartTotal = ₹${cartTotal}`;
    }
    return innerDisplay();
  }
  output += outerCart();
  document.getElementById("scopeOutput").textContent = output;
  console.log("Variable and scope demo",output);
});

// Function type demonstrations.
document.querySelectorAll(".function-tile").forEach(tile=>{
  tile.addEventListener("click",function(){
    const type = this.dataset.function;
    let output = "";
    if(type==="declaration"){
      welcomeStudent();
      output = `Function declaration with parameters and return value:\ncalculateItemSubtotal(150, 2)\nResult: ${money(calculateItemSubtotal(150,2))}\n\nFunction without parameters and without return value:\nwelcomeStudent() logs a welcome message to the console.`;
    }else if(type==="expression"){
      output = `Function expression\ncalculateGST(500)\nResult: ${money(calculateGST(500))}`;
    }else if(type==="arrow"){
      output = `Arrow function\ncalculateDiscount(500)\nResult: ${money(calculateDiscount(500))}`;
    }else if(type==="anonymous"){
      (function(){ output = "Anonymous callback function executed after this card was clicked."; })();
    }else if(type==="iife"){
      output = (function(){ return "IIFE executed immediately and returned: Campus Canteen is ready."; })();
    }
    document.getElementById("functionOutput").textContent = output;
    console.log(output);
  });
});

// Mouse, keyboard and form events.
const eventOutput = document.getElementById("eventOutput");
function logEvent(message){
  const time = new Date().toLocaleTimeString();
  eventOutput.textContent = `[${time}] ${message}\n` + (eventOutput.textContent==="Your interactions will appear here."?"":eventOutput.textContent);
}
const eventTarget = document.getElementById("eventTarget");
eventTarget.addEventListener("click",()=>logEvent("click event"));
eventTarget.addEventListener("dblclick",()=>logEvent("dblclick event"));
eventTarget.addEventListener("mouseover",()=>{eventTarget.classList.add("is-active");logEvent("mouseover event");});
eventTarget.addEventListener("mouseout",()=>{eventTarget.classList.remove("is-active");logEvent("mouseout event");});
eventTarget.addEventListener("mousedown",()=>logEvent("mousedown event"));
eventTarget.addEventListener("mouseup",()=>logEvent("mouseup event"));
eventTarget.addEventListener("mousemove",()=>{}); // mousemove is registered and intentionally not logged on every pixel.
document.addEventListener("keydown",event=>logEvent(`keydown: ${event.key}`));
document.getElementById("eventSearch").addEventListener("input",event=>logEvent(`input event: ${event.target.value}`));
document.getElementById("eventSearch").addEventListener("keyup",event=>logEvent(`keyup event: ${event.key}`));
const eventName = document.getElementById("eventName");
eventName.addEventListener("focus",()=>logEvent("focus event on customer name"));
eventName.addEventListener("blur",()=>logEvent("blur event on customer name"));
document.getElementById("eventCategory").addEventListener("change",event=>logEvent(`change event: category = ${event.target.value}`));
document.getElementById("eventDemoForm").addEventListener("submit",function(event){
  event.preventDefault();
  logEvent("submit event: demo form submitted successfully");
});
window.addEventListener("resize",()=>logEvent("resize event: browser window dimensions changed"));
window.addEventListener("scroll",()=>{}); // scroll event registered; kept quiet to avoid flooding the event log.
document.addEventListener("DOMContentLoaded",()=>console.log("DOMContentLoaded: HTML document parsed."));

// Event handling methods and programmatic event triggers.
const triggerOutput = document.getElementById("triggerOutput");
function logTrigger(message){triggerOutput.textContent = message;console.log(message);}
function inlineTriggerDemo(){logTrigger("Inline event handling: onclick attribute called inlineTriggerDemo().");}
document.getElementById("domPropertyBtn").onclick = function(){logTrigger("DOM event property: onclick function executed.");};

const listenerButton = document.getElementById("listenerBtn");
function listenerDemo(){logTrigger("addEventListener(): registered listener executed.");}
listenerButton.addEventListener("click",listenerDemo);
document.getElementById("removeListenerBtn").addEventListener("click",function(){
  listenerButton.removeEventListener("click",listenerDemo);
  listenerButton.textContent = "Listener removed";
  logTrigger("removeEventListener(): the listener has been removed. Click the first button to test.");
});

document.getElementById("autoAddBtn").addEventListener("click",()=>{
  document.getElementById("programmaticAddTarget").click();
  logTrigger("click(): JavaScript programmatically clicked the hidden Add test item button.");
});
document.getElementById("programmaticAddTarget").addEventListener("click",()=>{
  addToCart(1);
  logTrigger("Programmatically triggered Add to Cart: Idli added.");
});

document.getElementById("cart").addEventListener("cartUpdated",()=>{
  logTrigger("dispatchEvent(): cartUpdated event received — cart display refreshed.");
});
document.getElementById("dispatchBtn").addEventListener("click",()=>{
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
});
document.addEventListener("orderPlaced",event=>{
  logTrigger(`CustomEvent received: order ${event.detail.orderId}, status ${event.detail.status}, customer ${event.detail.customer}.`);
});
document.getElementById("customEventBtn").addEventListener("click",()=>{
  const orderEvent = new CustomEvent("orderPlaced",{detail:{orderId:Date.now(),status:"Demo success",customer:"Demo student"}});
  document.dispatchEvent(orderEvent);
});

// Alert, confirm and prompt popup demonstrations.
document.getElementById("alertDemoBtn").addEventListener("click",()=>alert("Welcome to Campus Canteen! Your food break starts here."));
document.getElementById("confirmDemoBtn").addEventListener("click",()=>{
  const confirmed = confirm("Would you like to confirm this demo action?");
  showToast(confirmed?"You selected OK.":"You selected Cancel.");
});
document.getElementById("promptDemoBtn").addEventListener("click",()=>{
  const name = prompt("Please enter your name:");
  document.getElementById("promptResult").textContent = name ? `Hello, ${name}!` : "No name entered.";
});

// Checkout uses confirm(), prompt() and alert() 
document.getElementById("placeOrderBtn").addEventListener("click",()=>{
  if(!cart.length){alert("Your cart is empty. Please add food items first.");return;}
  const subtotal = cart.reduce((sum,item)=>sum+calculateItemSubtotal(item.price,item.quantity),0);
  const total = subtotal + calculateGST(subtotal) - calculateDiscount(subtotal);
  const confirmed = confirm(`Confirm your Campus Canteen order?\nFinal amount: ${money(total)}`);
  if(!confirmed){showToast("Order cancelled. Your cart is unchanged.");return;}
  const customerName = prompt("Enter your name for the order:");
  if(!customerName || !customerName.trim()){alert("Name is required. Your order was not placed.");return;}
  const orderId = `CC${Date.now().toString().slice(-6)}`;
  const orderEvent = new CustomEvent("orderPlaced",{detail:{orderId,status:"Success",customer:customerName.trim()}});
  document.dispatchEvent(orderEvent);
  alert(`Thank you, ${customerName.trim()}!\nYour order ${orderId} has been placed successfully.\nTotal: ${money(total)}`);
  cart = [];
  renderCart();
  showToast("Order placed successfully.");
});
