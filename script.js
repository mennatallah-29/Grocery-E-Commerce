// Featured Categories
const categories = [
  { id: 'Milk', name: 'Milk', items: '11 items', bg: '#F4F6FA', icon: 'Images/Milk.png' },
  { id: 'kiwi', name: 'Organic Kiwi', items: '6 items', bg: '#F4F6FA', icon: 'Images/Kiwi.png' },
  { id: 'peach', name: 'Peach', items: '6 items', bg: '#F4F6FA', icon: 'Images/Peach.png' },
  { id: 'apple', name: 'Apple', items: '10 items', bg: '#F4F6FA', icon: 'Images/Apple.png' },
  { id: 'snacks', name: 'Snacks', items: '11 items', bg: '#F4F6FA', icon: 'Images/Snacks.png' },
  { id: 'vegetables', name: 'Vegetables', items: '6 items', bg: '#F4F6FA', icon: 'Images/Vegetables.png' },
  { id: 'strawberry', name: 'Strawberry', items: '10 items', bg: '#F4F6FA', icon: 'Images/Strawberry.png' },
  { id: 'plum', name: 'Black plum', items: '10 items', bg: '#F4F6FA', icon: 'Images/Plum.png' },
  { id: 'custard', name: 'Custard apple', items: '10 items', bg: '#F4F6FA', icon: 'Images/Custard-apple.png' },
  { id: 'coffee', name: 'Coffee', items: '11 items', bg: '#F4F6FA', icon: 'Images/Coffee.png' }
];

// Popular Products
const products = [
  { 
    id: 1, 
    tag: '13%', 
    tagClass: 'percent', 
    name: 'Seeds of Change Organic Red Rice', 
    cat: 'Baking & Grains', 
    category: 'baking', 
    rating: 1, 
    brand: 'NestFood', 
    price: '$28.85', 
    priceOld: '$32.60', 
    img: 'Images/Seeds of Change Organic Red Rice.png' 
  },
  { 
    id: 2, 
    tag: '66%', 
    tagClass: 'sale', 
    name: 'Crispy Fried Chicken Leg', 
    cat: 'Meats & Poultry', 
    category: 'meats', 
    rating: 3, 
    brand: 'NestFood', 
    price: '$23.00 - $122.00', 
    priceOld: '', 
    img: 'Images/All Natural Style Chicken Meatballs.png' 
  },
  { 
    id: 3, 
    tag: '81%', 
    tagClass: 'hot', 
    name: 'Angie’s Sweet & Salty Kettle Corn', 
    cat: 'Snacks & Baking', 
    category: 'baking', 
    rating: 1, 
    brand: 'Country Crock', 
    price: '$48.85', 
    priceOld: '$52.80', 
    img: 'Images/Angie’s Sweet & Salty Kettle Corn.png' 
  },
  { 
    id: 4, 
    tag: 'New', 
    tagClass: 'out', 
    name: 'Foster Farms Takeout Crispy Fries', 
    cat: 'Vegetables & Snacks', 
    category: 'vegetables', 
    rating: 0, 
    brand: 'Country Crock', 
    price: '$17.85', 
    priceOld: '$19.00', 
    img: 'Images/Foster Farms Takeout Crispy Classic.png' 
  },
  { 
    id: 5, 
    tag: 'Out of Stock', 
    tagClass: 'out', 
    name: 'Blue Almonds Lightly Salted Vegetables', 
    cat: 'Vegetables & Snacks', 
    category: 'vegetables', 
    rating: 1, 
    brand: 'Country Crock', 
    price: '$23.85', 
    priceOld: '$25.60', 
    img: 'Images/Blue Almonds Lightly Salted Vegetables.png' 
  },
  { 
    id: 6, 
    tag: '2%', 
    tagClass: 'percent', 
    name: 'Chobani Complete Vanilla Greek Yogurt', 
    cat: 'Milks & Dairies', 
    category: 'milks', 
    rating: 4, 
    brand: 'NestFood', 
    price: '$54.85', 
    priceOld: '$55.80', 
    img: 'Images/Chobani Complete Vanilla Greek Yogurt.png' 
  },
  { 
    id: 7, 
    tag: '8%', 
    tagClass: 'percent', 
    name: 'Haagen Caramel Cone Ice Cream', 
    cat: 'Milks & Dairies', 
    category: 'milks', 
    rating: 2, 
    brand: 'Country Crock', 
    price: '$22.85', 
    priceOld: '$24.80', 
    img: 'Images/Haagen Caramel Cone Ice Cream.png' 
  },
  { 
    id: 8, 
    tag: '8%', 
    tagClass: 'percent', 
    name: 'Gorton’s Beer Battered Fish Fillets', 
    cat: 'Meats & Seafood', 
    category: 'meats', 
    rating: 3, 
    brand: 'Old El Paso', 
    price: '$23.85', 
    priceOld: '$25.80', 
    img: 'Images/Gorton’s Beer Battered Fish Fillets.png' 
  },
  { 
    id: 9, 
    tag: '6%', 
    tagClass: 'percent', 
    name: 'Encore Seafoods Stuffed Clams', 
    cat: 'Meats & Seafood', 
    category: 'meats', 
    rating: 4, 
    brand: 'NestFood', 
    price: '$35.85', 
    priceOld: '$37.80', 
    img: 'Images/Encore Seafoods Stuffed Clams.png' 
  },
  { 
    id: 10, 
    tag: '3%', 
    tagClass: 'percent', 
    name: 'Organic Fresh Mixed Tropical Fruits', 
    cat: 'Fresh Fruits', 
    category: 'fruits', 
    rating: 5, 
    brand: 'NestFood', 
    price: '$12.85', 
    priceOld: '$14.80', 
    img: 'Images/Organic Fresh Mixed Tropical Fruits.png' 
  }
];

// Render Categories Function
function renderCategories() {
  const categoriesGrid = document.getElementById('categoriesGrid');
  if (!categoriesGrid) return;

  categoriesGrid.innerHTML = categories.map(cat => `
    <div class="category-card" style="background-color: ${cat.bg};">
      <img src="${cat.icon}" alt="${cat.name}">
      <h5>${cat.name}</h5>
      <span>${cat.items}</span>
    </div>
  `).join('');
}

// Render Stars Function
function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fa-solid fa-star text-warning"></i>';
    } else {
      stars += '<i class="fa-regular fa-star text-muted"></i>';
    }
  }
  return stars;
}

// Render Products Function
function renderProducts(itemsToRender) {
  const productsGrid = document.getElementById('productsGrid');
  if (!productsGrid) return;

  productsGrid.innerHTML = itemsToRender.map(product => `
    <div class="product-card">
      ${product.tag ? `<span class="badge-tag ${product.tagClass}">${product.tag}</span>` : ''}
      <img src="${product.img}" alt="${product.name}">
      <p class="p-cat">${product.cat}</p>
      <h4 class="p-title">${product.name}</h4>
      <div class="p-rating">
        ${generateStars(product.rating)}
        <span>(${product.rating})</span>
      </div>
      <p class="p-brand">By <span>${product.brand}</span></p>
      <div class="p-footer">
        <div class="p-price">
          ${product.price}
          ${product.priceOld ? `<span class="p-price-old">${product.priceOld}</span>` : ''}
        </div>
        <button class="btn-add"><i class="fa-solid fa-cart-shopping"></i> Add</button>
      </div>
    </div>
  `).join('');
}

// Filter Functionality
function filterByCategory(categoryName, element) {
  if (element) {
    const tabs = document.querySelectorAll('.filter-tabs .tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
  } else {
    const tabs = document.querySelectorAll('.filter-tabs .tab');
    tabs.forEach(tab => {
      tab.classList.remove('active');
      if (tab.getAttribute('onclick')?.includes(`'${categoryName}'`)) {
        tab.classList.add('active');
      }
    });
  }

  if (categoryName === 'all') {
    renderProducts(products);
  } else {
    const filteredProducts = products.filter(product => product.category === categoryName);
    renderProducts(filteredProducts);
  }

  document.getElementById('productsSection')?.scrollIntoView({ behavior: 'smooth' });
}

// Initial Run on Page Load
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts(products);
});