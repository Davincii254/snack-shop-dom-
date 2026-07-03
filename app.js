// ============================================================
// app.js — Front-End Snack Shop DOM Project
// ============================================================
// This file replaces the old cli.js.
// Instead of printing to the terminal with console.log(), we
// now update the web page by reading and changing DOM elements.
// ============================================================

// ------------------------------------------------------------
// DATA: this replaces menu.js in the browser version
// ------------------------------------------------------------
const snacks = [
  { id: 1, name: 'Popcorn', price: 150 },
  { id: 2, name: 'Soda', price: 100 },
  { id: 3, name: 'Chocolate', price: 120 },
  { id: 4, name: 'Chips', price: 80 },
  { id: 5, name: 'Hot Dog', price: 200 }
];

// ------------------------------------------------------------
// HELPER FUNCTIONS: same logic as your cartFunctions.js
// ------------------------------------------------------------
function findSnackById(snacksArray, snackId) {
  return snacksArray.find((snack) => snack.id === snackId);
}

function addSnackToCart(cartArray, snack) {
  return [...cartArray, snack];
}

function removeSnackFromCartByIndex(cartArray, indexToRemove) {
  return cartArray.filter((snack, index) => index !== indexToRemove);
}

function calculateTotal(cartArray) {
  return cartArray.reduce((total, snack) => total + snack.price, 0);
}

function getSnackNames(cartArray) {
  return cartArray.map((snack) => snack.name);
}

function countSnacks(cartArray) {
  return cartArray.length;
}

function getMostExpensiveSnack(cartArray) {
  if (cartArray.length === 0) {
    return null;
  }

  return cartArray.reduce((mostExpensive, snack) => {
    return snack.price > mostExpensive.price ? snack : mostExpensive;
  });
}

// ------------------------------------------------------------
// DOM SELECTIONS: grab elements from index.html
// ------------------------------------------------------------
// document.querySelector() and getElementById() let JavaScript
// connect to real HTML elements on the page.
const menuGrid = document.getElementById('menuGrid');
const menuCountBadge = document.getElementById('menuCountBadge');
const searchInput = document.getElementById('searchInput');

const cartList = document.getElementById('cartList');
const emptyCartMessage = document.getElementById('emptyCartMessage');
const cartCountBadge = document.getElementById('cartCountBadge');
const itemCountText = document.getElementById('itemCountText');
const totalText = document.getElementById('totalText');
const expensiveText = document.getElementById('expensiveText');

const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const activityLog = document.getElementById('activityLog');
const toast = document.getElementById('toast');

// ------------------------------------------------------------
// STATE: data that can change while the app is running
// ------------------------------------------------------------
let cart = [];
let currentSearchTerm = '';

// ------------------------------------------------------------
// renderMenu()
// ------------------------------------------------------------
// PURPOSE: Turn snack objects into visible HTML cards.
// DOM CONCEPTS SHOWN:
//   - clearing old HTML
//   - creating elements
//   - adding classes
//   - setting textContent
//   - setting data attributes
//   - appending children
// ------------------------------------------------------------
function renderMenu() {
  menuGrid.innerHTML = '';

  const filteredSnacks = snacks.filter((snack) => {
    return snack.name.toLowerCase().includes(currentSearchTerm.toLowerCase());
  });

  menuCountBadge.textContent = `${filteredSnacks.length} snacks`;

  if (filteredSnacks.length === 0) {
    const message = document.createElement('p');
    message.classList.add('empty-state');
    message.textContent = 'No snacks match your search.';
    menuGrid.appendChild(message);
    return;
  }

  filteredSnacks.forEach((snack) => {
    const article = document.createElement('article');
    article.classList.add('snack-card');

    const title = document.createElement('h3');
    title.textContent = snack.name;

    const price = document.createElement('p');
    price.classList.add('snack-price');
    price.textContent = `KES ${snack.price}`;

    const button = document.createElement('button');
    button.classList.add('primary-btn');
    button.type = 'button';
    button.textContent = 'Add to cart';

    // data-id stores the snack id directly on the button in HTML.
    // Later, the click event reads this value back using dataset.id.
    button.dataset.id = snack.id;

    article.appendChild(title);
    article.appendChild(price);
    article.appendChild(button);
    menuGrid.appendChild(article);
  });
}

// ------------------------------------------------------------
// renderCart()
// ------------------------------------------------------------
// PURPOSE: Make the cart array appear on the page.
// DOM CONCEPTS SHOWN:
//   - conditional rendering
//   - class toggling
//   - disabling buttons
//   - rendering repeated list items
// ------------------------------------------------------------
function renderCart() {
  cartList.innerHTML = '';

  const itemCount = countSnacks(cart);
  const total = calculateTotal(cart);
  const mostExpensive = getMostExpensiveSnack(cart);

  cartCountBadge.textContent = `${itemCount} items`;
  itemCountText.textContent = itemCount;
  totalText.textContent = `KES ${total}`;
  expensiveText.textContent = mostExpensive
    ? `${mostExpensive.name} — KES ${mostExpensive.price}`
    : 'None';

  const cartIsEmpty = cart.length === 0;
  emptyCartMessage.hidden = !cartIsEmpty;
  clearCartBtn.disabled = cartIsEmpty;
  checkoutBtn.disabled = cartIsEmpty;

  cart.forEach((snack, index) => {
    const item = document.createElement('li');
    item.classList.add('cart-item');

    const info = document.createElement('div');

    const name = document.createElement('strong');
    name.textContent = snack.name;

    const price = document.createElement('span');
    price.textContent = `KES ${snack.price}`;

    const removeButton = document.createElement('button');
    removeButton.classList.add('small-btn');
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.dataset.index = index;

    info.appendChild(name);
    info.appendChild(price);
    item.appendChild(info);
    item.appendChild(removeButton);
    cartList.appendChild(item);
  });
}

// ------------------------------------------------------------
// renderEverything()
// ------------------------------------------------------------
// One function that refreshes the whole screen whenever state changes.
// This is the browser version of repeatedly printing the CLI menu/cart.
// ------------------------------------------------------------
function renderEverything() {
  renderMenu();
  renderCart();
}

// ------------------------------------------------------------
// showToast(message)
// ------------------------------------------------------------
// PURPOSE: Show temporary feedback when the user does something.
// DOM CONCEPTS SHOWN:
//   - changing text
//   - adding/removing CSS classes
//   - using setTimeout for timed UI changes
// ------------------------------------------------------------
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

// ------------------------------------------------------------
// addLog(message)
// ------------------------------------------------------------
// PURPOSE: Create a visible history of DOM-related actions.
// This is useful for learning because the page tells you what
// JavaScript just changed.
// ------------------------------------------------------------
function addLog(message) {
  const logItem = document.createElement('li');
  logItem.textContent = message;

  activityLog.prepend(logItem);

  if (activityLog.children.length > 8) {
    activityLog.removeChild(activityLog.lastElementChild);
  }
}

// ------------------------------------------------------------
// EVENT LISTENERS
// ------------------------------------------------------------
// Events replace readline input from the CLI.
// Instead of waiting for typed terminal input, the browser reacts
// to clicks, typing, and button presses.
// ------------------------------------------------------------

// Event delegation: one click listener on the whole menu grid
// handles every current and future Add to cart button.
menuGrid.addEventListener('click', (event) => {
  if (!event.target.matches('button[data-id]')) {
    return;
  }

  const snackId = Number(event.target.dataset.id);
  const snack = findSnackById(snacks, snackId);

  if (!snack) {
    showToast('That snack does not exist.');
    return;
  }

  cart = addSnackToCart(cart, snack);
  renderCart();
  showToast(`${snack.name} added to cart.`);
  addLog(`Clicked Add. DOM re-rendered the cart with ${cart.length} item(s).`);
});

// Event delegation for remove buttons in the cart.
cartList.addEventListener('click', (event) => {
  if (!event.target.matches('button[data-index]')) {
    return;
  }

  const indexToRemove = Number(event.target.dataset.index);
  const removedSnack = cart[indexToRemove];

  cart = removeSnackFromCartByIndex(cart, indexToRemove);
  renderCart();
  showToast(`${removedSnack.name} removed from cart.`);
  addLog(`Clicked Remove. DOM rebuilt the cart list without ${removedSnack.name}.`);
});

// input event: fires every time the user types in the search box.
searchInput.addEventListener('input', (event) => {
  currentSearchTerm = event.target.value;
  renderMenu();
  addLog(`Typed in search. DOM filtered menu cards using: "${currentSearchTerm}".`);
});

clearCartBtn.addEventListener('click', () => {
  cart = [];
  renderCart();
  showToast('Cart cleared.');
  addLog('Clicked Clear Cart. DOM showed the empty-cart message.');
});

checkoutBtn.addEventListener('click', () => {
  const names = getSnackNames(cart).join(', ');
  const total = calculateTotal(cart);

  showToast(`Checked out: ${names}. Total: KES ${total}.`);
  addLog('Clicked Checkout. DOM displayed a checkout message using current cart state.');
});

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  addLog('Clicked Toggle Theme. DOM toggled a CSS class on the body element.');
});

// ------------------------------------------------------------
// INITIAL PAGE LOAD
// ------------------------------------------------------------
renderEverything();
addLog('Page loaded. JavaScript selected DOM nodes and rendered the menu.');
