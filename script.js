const handleViewMenu = () => {
  window.location.href = "/menu"; // or use router.push("/menu")
};

const handleReservation = () => {
  window.location.href = "/reservation";
};

// Menu data
const menuItems = [
  {
    id: 1,
    name: "Truffle Risotto",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop",
    category: "main-course",
    rating: 4.9,
    reviews: 124,
    description: "Creamy arborio rice with black truffle, parmesan, and wild mushrooms",
    dietary: ["Vegetarian", "Gluten-Free Available"],
    spiceLevel: 0,
    ingredients: ["Arborio Rice", "Black Truffle", "Aged Parmesan", "Wild Mushrooms", "Truffle Oil", "Fresh Herbs"],
    calories: 420,
    prepTime: "25-30 minutes",
  },
  {
    id: 2,
    name: "Grilled Salmon",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    category: "main-course",
    rating: 4.8,
    reviews: 89,
    description: "Atlantic salmon with lemon herb butter and seasonal vegetables",
    dietary: ["Gluten-Free", "Keto-Friendly"],
    spiceLevel: 0,
    ingredients: ["Atlantic Salmon", "Lemon", "Herbs", "Seasonal Vegetables", "Olive Oil"],
    calories: 380,
    prepTime: "20-25 minutes",
  },
  {
    id: 3,
    name: "Chocolate Lava Cake",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
    category: "desserts",
    rating: 4.9,
    reviews: 156,
    description: "Warm chocolate cake with molten center, vanilla ice cream",
    dietary: ["Vegetarian"],
    spiceLevel: 0,
    ingredients: ["Dark Chocolate", "Butter", "Eggs", "Sugar", "Flour", "Vanilla Ice Cream"],
    calories: 520,
    prepTime: "15-20 minutes",
  },
  {
    id: 4,
    name: "Craft Cocktail Selection",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop",
    category: "beverages",
    rating: 4.7,
    reviews: 67,
    description: "House-made cocktails with premium spirits and fresh ingredients",
    dietary: ["Vegan Options"],
    spiceLevel: 0,
    ingredients: ["Premium Spirits", "Fresh Fruits", "Herbs", "House-made Syrups"],
    calories: 180,
    prepTime: "5-10 minutes",
  },
  {
    id: 5,
    name: "Burrata Caprese",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=300&fit=crop",
    category: "appetizers",
    rating: 4.8,
    reviews: 203,
    description: "Fresh burrata with heirloom tomatoes, basil, and balsamic glaze",
    dietary: ["Vegetarian", "Gluten-Free"],
    spiceLevel: 0,
    ingredients: ["Burrata Cheese", "Heirloom Tomatoes", "Fresh Basil", "Balsamic Glaze", "Extra Virgin Olive Oil"],
    calories: 280,
    prepTime: "10-15 minutes",
  },
  {
    id: 6,
    name: "Wagyu Beef Tenderloin",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    category: "main-course",
    rating: 4.9,
    reviews: 98,
    description: "Premium wagyu beef with roasted garlic and red wine reduction",
    dietary: ["Gluten-Free", "Keto-Friendly"],
    spiceLevel: 0,
    ingredients: ["Wagyu Beef", "Roasted Garlic", "Red Wine", "Fresh Herbs", "Seasonal Vegetables"],
    calories: 580,
    prepTime: "30-35 minutes",
  },
  {
    id: 7,
    name: "Spicy Thai Curry",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
    category: "main-course",
    rating: 4.7,
    reviews: 145,
    description: "Authentic Thai red curry with coconut milk and fresh vegetables",
    dietary: ["Vegan", "Gluten-Free"],
    spiceLevel: 3,
    ingredients: ["Thai Red Curry Paste", "Coconut Milk", "Fresh Vegetables", "Thai Basil", "Jasmine Rice"],
    calories: 350,
    prepTime: "20-25 minutes",
  },
  {
    id: 8,
    name: "Fresh Juice Blend",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=300&fit=crop",
    category: "beverages",
    rating: 4.6,
    reviews: 87,
    description: "Daily selection of fresh-pressed seasonal fruit juices",
    dietary: ["Vegan", "Gluten-Free"],
    spiceLevel: 0,
    ingredients: ["Seasonal Fruits", "Fresh Herbs", "Natural Sweeteners"],
    calories: 120,
    prepTime: "5 minutes",
  },
]

// Cart functionality
let cart = []
let currentMenuItem = null

// DOM elements
const cartBtn = document.getElementById("cart-btn")
const cartCount = document.getElementById("cart-count")
const cartSlideout = document.getElementById("cart-slideout")
const cartOverlay = document.getElementById("cart-overlay")
const cartClose = document.getElementById("cart-close")
const cartItems = document.getElementById("cart-items")
const cartFooter = document.getElementById("cart-footer")
const cartTotal = document.getElementById("cart-total")
const cartItemCount = document.getElementById("cart-item-count")

const authBtn = document.getElementById("auth-btn")
const authModal = document.getElementById("auth-modal")
const authOverlay = document.getElementById("auth-overlay")
const authClose = document.getElementById("auth-close")

const menuModal = document.getElementById("menu-modal")
const menuOverlay = document.getElementById("menu-overlay")
const menuClose = document.getElementById("menu-close")

const themeToggle = document.getElementById("theme-toggle")
const mobileMenuToggle = document.getElementById("mobile-menu-toggle")
const navMenu = document.getElementById("nav-menu")

const toast = document.getElementById("toast")
const toastMessage = document.getElementById("toast-message")

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  renderFeaturedMenu()
  setupEventListeners()
  setupTheme()
  setupSmoothScrolling()
}

// Render featured menu items
function renderFeaturedMenu() {
  const menuGrid = document.getElementById("featured-menu-grid")
  menuGrid.innerHTML = ""

  menuItems.forEach((item) => {
    const menuCard = createMenuCard(item)
    menuGrid.appendChild(menuCard)
  })
}

// Create menu card element
function createMenuCard(item) {
  const card = document.createElement("div")
  card.className = "menu-card"
  card.dataset.category = item.category

  const stars = generateStars(item.rating)
  const badges = generateBadges(item)

  card.innerHTML = `
        <div class="menu-card-image">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="menu-card-badges">
                ${badges}
            </div>
        </div>
        <div class="menu-card-content">
            <h3 class="menu-card-title">${item.name}</h3>
            <p class="menu-card-description">${item.description}</p>
            <div class="menu-card-rating">
                <div class="stars">${stars}</div>
                <span>(${item.reviews})</span>
            </div>
            <div class="menu-card-footer">
                <span class="menu-card-price">$${item.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                    Add to Order
                </button>
            </div>
        </div>
    `

  card.addEventListener("click", (e) => {
    if (!e.target.classList.contains("add-to-cart-btn")) {
      openMenuModal(item)
    }
  })

  return card
}

// Generate star rating HTML
function generateStars(rating) {
  let stars = ""
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fas fa-star star"></i>'
    } else {
      stars += '<i class="fas fa-star star empty"></i>'
    }
  }
  return stars
}

// Generate dietary badges
function generateBadges(item) {
  let badges = ""

  if (item.dietary.some((diet) => diet.includes("Vegetarian"))) {
    badges += '<span class="badge badge-vegetarian"><i class="fas fa-leaf"></i> V</span>'
  }

  if (item.spiceLevel > 0) {
    badges += `<span class="badge badge-spicy"><i class="fas fa-fire"></i> ${item.spiceLevel}</span>`
  }

  return badges
}

// Setup event listeners
function setupEventListeners() {
  // Cart functionality
  cartBtn.addEventListener("click", toggleCart)
  cartOverlay.addEventListener("click", closeCart)
  cartClose.addEventListener("click", closeCart)

  // Auth modal
  authBtn.addEventListener("click", openAuthModal)
  authOverlay.addEventListener("click", closeAuthModal)
  authClose.addEventListener("click", closeAuthModal)

  // Menu modal
  menuOverlay.addEventListener("click", closeMenuModal)
  menuClose.addEventListener("click", closeMenuModal)

  // Theme toggle
  themeToggle.addEventListener("click", toggleTheme)

  // Mobile menu
  mobileMenuToggle.addEventListener("click", toggleMobileMenu)

  // Category filters
  const filterBtns = document.querySelectorAll(".filter-btn")
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => filterMenu(btn.dataset.category))
  })

  // Auth tabs
  const authTabs = document.querySelectorAll(".auth-tab")
  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchAuthTab(tab.dataset.tab))
  })

  // Newsletter form
  const newsletterForm = document.getElementById("newsletter-form")
  newsletterForm.addEventListener("submit", handleNewsletterSubmit)

  // Menu modal quantity controls
  document.getElementById("quantity-minus").addEventListener("click", decreaseQuantity)
  document.getElementById("quantity-plus").addEventListener("click", increaseQuantity)
  document.getElementById("add-to-order").addEventListener("click", addCurrentItemToCart)

  // Escape key to close modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart()
      closeAuthModal()
      closeMenuModal()
    }
  })
}

// Cart functions
function toggleCart() {
  cartSlideout.classList.toggle("active")
}

function closeCart() {
  cartSlideout.classList.remove("active")
}

function addToCart(itemId) {
  const item = menuItems.find((item) => item.id === itemId)
  if (!item) return

  const existingItem = cart.find((cartItem) => cartItem.id === itemId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      ...item,
      quantity: 1,
      specialInstructions: "",
    })
  }

  updateCartUI()
  showToast(`${item.name} added to order!`)
}

function removeFromCart(itemId) {
  cart = cart.filter((item) => item.id !== itemId)
  updateCartUI()
}

function updateCartQuantity(itemId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(itemId)
    return
  }

  const item = cart.find((item) => item.id === itemId)
  if (item) {
    item.quantity = newQuantity
    updateCartUI()
  }
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  cartCount.textContent = totalItems
  cartItemCount.textContent = totalItems
  cartTotal.textContent = totalPrice.toFixed(2)

  if (totalItems > 0) {
    cartCount.style.display = "flex"
    cartFooter.style.display = "block"
  } else {
    cartCount.style.display = "none"
    cartFooter.style.display = "none"
  }

  renderCartItems()
}

function renderCartItems() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Your order is empty</p>
            </div>
        `
    return
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="quantity-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Menu modal functions
function openMenuModal(item) {
  currentMenuItem = item

  document.getElementById("menu-item-name").textContent = item.name
  document.getElementById("menu-item-img").src = item.image
  document.getElementById("menu-item-img").alt = item.name
  document.getElementById("menu-item-stars").innerHTML = generateStars(item.rating)
  document.getElementById("menu-item-reviews").textContent = `(${item.reviews} reviews)`
  document.getElementById("menu-item-price").textContent = item.price.toFixed(2)
  document.getElementById("menu-item-description").textContent = item.description

  // Render dietary badges
  const dietaryContainer = document.getElementById("menu-item-dietary")
  dietaryContainer.innerHTML = item.dietary
    .map((diet) => `<span class="badge badge-vegetarian"><i class="fas fa-leaf"></i> ${diet}</span>`)
    .join("")

  // Reset quantity
  document.getElementById("quantity-value").textContent = "1"
  document.getElementById("special-instructions").value = ""

  menuModal.classList.add("active")
}

function closeMenuModal() {
  menuModal.classList.remove("active")
  currentMenuItem = null
}

function decreaseQuantity() {
  const quantityElement = document.getElementById("quantity-value")
  let quantity = Number.parseInt(quantityElement.textContent)
  if (quantity > 1) {
    quantity--
    quantityElement.textContent = quantity
  }
}

function increaseQuantity() {
  const quantityElement = document.getElementById("quantity-value")
  let quantity = Number.parseInt(quantityElement.textContent)
  quantity++
  quantityElement.textContent = quantity
}

function addCurrentItemToCart() {
  if (!currentMenuItem) return

  const quantity = Number.parseInt(document.getElementById("quantity-value").textContent)
  const specialInstructions = document.getElementById("special-instructions").value

  const existingItem = cart.find(
    (cartItem) => cartItem.id === currentMenuItem.id && cartItem.specialInstructions === specialInstructions,
  )

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({
      ...currentMenuItem,
      quantity: quantity,
      specialInstructions: specialInstructions,
    })
  }

  updateCartUI()
  showToast(`${currentMenuItem.name} added to order!`)
  closeMenuModal()
}

// Auth modal functions
function openAuthModal() {
  authModal.classList.add("active")
}

function closeAuthModal() {
  authModal.classList.remove("active")
}

function switchAuthTab(tab) {
  // Update tab buttons
  document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"))
  document.querySelector(`[data-tab="${tab}"]`).classList.add("active")

  // Update form content
  document.querySelectorAll(".auth-form").forEach((f) => f.classList.remove("active"))
  document.getElementById(`${tab}-form`).classList.add("active")
}

// Theme functions
function setupTheme() {
  const savedTheme = localStorage.getItem("theme") || "light"
  document.documentElement.setAttribute("data-theme", savedTheme)
  updateThemeIcon(savedTheme)
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeIcon(newTheme)
}

function updateThemeIcon(theme) {
  const icon = themeToggle.querySelector("i")
  icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon"
}

// Mobile menu functions
function toggleMobileMenu() {
  navMenu.classList.toggle("active")
  const icon = mobileMenuToggle.querySelector("i")
  icon.className = navMenu.classList.contains("active") ? "fas fa-times" : "fas fa-bars"
}

// Filter menu items
function filterMenu(category) {
  // Update active filter button
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"))
  document.querySelector(`[data-category="${category}"]`).classList.add("active")

  // Filter menu cards
  const menuCards = document.querySelectorAll(".menu-card")
  menuCards.forEach((card) => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "block"
      card.style.animation = "fadeIn 0.5s ease-in-out"
    } else {
      card.style.display = "none"
    }
  })
}

// Newsletter form handler
function handleNewsletterSubmit(e) {
  e.preventDefault()
  const email = e.target.querySelector('input[type="email"]').value

  // Simulate API call
  showToast("Thank you for subscribing to our newsletter!")
  e.target.reset()
}

// Toast notification
function showToast(message) {
  toastMessage.textContent = message
  toast.classList.add("show")

  setTimeout(() => {
    toast.classList.remove("show")
  }, 3000)
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        const offsetTop = target.offsetTop - 80 // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })

        // Close mobile menu if open
        navMenu.classList.remove("active")
        mobileMenuToggle.querySelector("i").className = "fas fa-bars"
      }
    })
  })
}

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)"
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)"
    navbar.style.boxShadow = "none"
  }
})

// Search functionality
document.querySelector(".search-input").addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase()
  const menuCards = document.querySelectorAll(".menu-card")

  menuCards.forEach((card) => {
    const title = card.querySelector(".menu-card-title").textContent.toLowerCase()
    const description = card.querySelector(".menu-card-description").textContent.toLowerCase()

    if (title.includes(searchTerm) || description.includes(searchTerm)) {
      card.style.display = "block"
    } else {
      card.style.display = "none"
    }
  })
})

// Form validation and submission
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // Basic form validation
    const inputs = form.querySelectorAll("input[required]")
    let isValid = true

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false
        input.style.borderColor = "var(--destructive)"
      } else {
        input.style.borderColor = "var(--border)"
      }
    })

    if (isValid) {
      showToast("Form submitted successfully!")
      form.reset()

      // Close modals if form is in modal
      if (form.closest(".modal")) {
        closeAuthModal()
      }
    } else {
      showToast("Please fill in all required fields.")
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.querySelectorAll(".menu-card, .about-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Lazy loading for images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src || img.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    imageObserver.observe(img)
  })
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Apply debouncing to scroll events
window.addEventListener(
  "scroll",
  debounce(() => {
    // Scroll-based animations or effects can go here
  }, 10),
)

// Local storage for cart persistence
function saveCartToStorage() {
  localStorage.setItem("restaurantCart", JSON.stringify(cart))
}

function loadCartFromStorage() {
  const savedCart = localStorage.getItem("restaurantCart")
  if (savedCart) {
    cart = JSON.parse(savedCart)
    updateCartUI()
  }
}

// Load cart on page load
document.addEventListener("DOMContentLoaded", loadCartFromStorage)

// Save cart whenever it changes
const originalUpdateCartUI = updateCartUI
updateCartUI = () => {
  originalUpdateCartUI()
  saveCartToStorage()
}

// Error handling for images
document.addEventListener(
  "error",
  (e) => {
    if (e.target.tagName === "IMG") {
      e.target.src =
        'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f1f5f9"/><text x="200" y="150" text-anchor="middle" fill="%2364748b" font-family="Arial" font-size="16">Image not available</text></svg>'
    }
  },
  true,
)

// Accessibility improvements
document.addEventListener("keydown", (e) => {
  // Tab navigation for modals
  if (e.key === "Tab") {
    const activeModal = document.querySelector(".modal.active")
    if (activeModal) {
      const focusableElements = activeModal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault()
        lastElement.focus()
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault()
        firstElement.focus()
      }
    }
  }
})

// Initialize cart count on page load
updateCartUI()
