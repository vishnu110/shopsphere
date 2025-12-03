/**
 * ShopSphere E-Commerce Logic
 * Vanilla JS - No Frameworks
 */

/* =========================================
   1. PRODUCT DATA (Single Source of Truth)
   ========================================= */
const products = [
    {
        id: 1,
        title: "Minimalist Lounge Chair",
        price: 149.99,
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80",
        rating: 4.5,
        ratingCount: 120,
        isNew: true,
        description: "A sleek, modern lounge chair perfect for any living room. Made with premium oak wood and breathable fabric.",
        tags: ["chair", "home", "modern"],
        variants: { color: ["Gray", "Beige", "Charcoal"], material: ["Fabric", "Velvet"] }
    },
    {
        id: 2,
        title: "Ceramic Vase Set",
        price: 45.00,
        category: "Decor",
        image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        ratingCount: 85,
        isNew: false,
        description: "Hand-crafted ceramic vases. Set of 3 distinct shapes.",
        tags: ["vase", "decor", "art"],
        variants: { color: ["White", "Terracotta"] }
    },
    {
        id: 3,
        title: "Wireless Noise-Cancelling Headphones",
        price: 299.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        ratingCount: 340,
        isNew: true,
        isFeatured: true,
        description: "Experience pure sound with our latest noise-cancelling technology. 30-hour battery life.",
        tags: ["audio", "tech", "music"],
        variants: { color: ["Black", "Silver", "Navy"] }
    },
    {
        id: 4,
        title: "Organic Cotton T-Shirt",
        price: 25.00,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
        rating: 4.2,
        ratingCount: 45,
        isNew: false,
        description: "100% Organic cotton, soft touch, sustainable production.",
        tags: ["clothing", "shirt", "eco"],
        variants: { size: ["S", "M", "L", "XL"], color: ["White", "Black", "Sage"] }
    },
    {
        id: 5,
        title: "Smart Watch Series 5",
        price: 199.50,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        ratingCount: 210,
        isNew: false,
        isFeatured: true,
        description: "Track your fitness, heart rate, and notifications on the go.",
        tags: ["tech", "watch", "fitness"],
        variants: { color: ["Black", "Rose Gold"], size: ["40mm", "44mm"] }
    },
    {
        id: 6,
        title: "Leather Crossbody Bag",
        price: 120.00,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        ratingCount: 92,
        isNew: true,
        description: "Genuine leather bag with adjustable strap and gold hardware.",
        tags: ["bag", "leather", "accessories"],
        variants: { color: ["Brown", "Black"] }
    },
    {
        id: 7,
        title: "Mechanical Keyboard",
        price: 110.00,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b91a05c?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        ratingCount: 150,
        isNew: false,
        description: "RGB Backlit mechanical keyboard with linear switches.",
        tags: ["tech", "gaming", "office"],
        variants: { switch: ["Red", "Blue", "Brown"] }
    },
    {
        id: 8,
        title: "Modern Desk Lamp",
        price: 65.00,
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1507473888900-52e1ad14592d?auto=format&fit=crop&w=600&q=80",
        rating: 4.4,
        ratingCount: 55,
        isNew: false,
        description: "Adjustable arm desk lamp with dimmable LED light.",
        tags: ["light", "office", "home"],
        variants: { color: ["Matte Black", "White"] }
    }
];

/* =========================================
   2. STATE MANAGEMENT (LocalStorage)
   ========================================= */

const Storage = {
    getCart: () => JSON.parse(localStorage.getItem('shopSphere_cart')) || [],
    saveCart: (cart) => localStorage.setItem('shopSphere_cart', JSON.stringify(cart)),
    getWishlist: () => JSON.parse(localStorage.getItem('shopSphere_wishlist')) || [],
    saveWishlist: (list) => localStorage.setItem('shopSphere_wishlist', JSON.stringify(list))
};

/* =========================================
   3. UI COMPONENTS & RENDERERS
   ========================================= */

// Render Header (Global)
function renderHeader() {
    const header = document.getElementById('header-container');
    const cartCount = Storage.getCart().reduce((acc, item) => acc + item.qty, 0);
    const wishlistCount = Storage.getWishlist().length;

    header.innerHTML = `
    <nav class="bg-white shadow-md fixed w-full z-50 transition-all duration-300" id="main-nav">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16 items-center">
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center">
                    <a href="index.html" class="text-2xl font-bold text-slate-800 tracking-tight">
                        Shop<span class="text-indigo-600">Sphere</span>
                    </a>
                </div>

                <!-- Desktop Nav -->
                <div class="hidden md:flex space-x-8">
                    <a href="index.html" class="text-slate-600 hover:text-indigo-600 font-medium transition">Home</a>
                    <a href="shop.html" class="text-slate-600 hover:text-indigo-600 font-medium transition">Shop</a>
                    <a href="about.html" class="text-slate-600 hover:text-indigo-600 font-medium transition">About</a>
                    <a href="contact.html" class="text-slate-600 hover:text-indigo-600 font-medium transition">Contact</a>
                </div>

                <!-- Icons -->
                <div class="hidden md:flex items-center space-x-6">
                    <div class="relative group">
                        <input type="text" id="global-search" placeholder="Search..." class="pl-8 pr-2 py-1 rounded-full border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm w-32 focus:w-48 transition-all">
                        <i class="fas fa-search absolute left-3 top-2 text-slate-400 text-xs"></i>
                    </div>
                    <a href="wishlist.html" class="relative text-slate-600 hover:text-indigo-600">
                        <i class="far fa-heart text-xl"></i>
                        <span id="header-wishlist-count" class="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ${wishlistCount === 0 ? 'hidden' : ''}">${wishlistCount}</span>
                    </a>
                    <a href="cart.html" class="relative text-slate-600 hover:text-indigo-600">
                        <i class="fas fa-shopping-bag text-xl"></i>
                        <span id="header-cart-count" class="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ${cartCount === 0 ? 'hidden' : ''}">${cartCount}</span>
                    </a>
                </div>

                <!-- Mobile Menu Button -->
                <div class="md:hidden flex items-center">
                    <button id="mobile-menu-btn" class="text-slate-600 hover:text-indigo-600 focus:outline-none">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-slate-100 absolute w-full">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <a href="index.html" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Home</a>
                <a href="shop.html" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Shop</a>
                <a href="cart.html" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Cart (${cartCount})</a>
                <a href="wishlist.html" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Wishlist (${wishlistCount})</a>
            </div>
        </div>
    </nav>
    <div class="h-16"></div> <!-- Spacer for sticky header -->
    `;

    // Global Search Logic
    const searchInput = document.getElementById('global-search');
    if(searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                window.location.href = `shop.html?search=${encodeURIComponent(searchInput.value)}`;
            }
        });
    }

    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}

// Render Footer (Global)
function renderFooter() {
    const footer = document.getElementById('footer-container');
    footer.innerHTML = `
    <footer class="bg-slate-900 text-slate-300 pt-16 pb-8 mt-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div class="col-span-1 md:col-span-1">
                    <a href="index.html" class="text-2xl font-bold text-white tracking-tight mb-4 inline-block">
                        Shop<span class="text-indigo-500">Sphere</span>
                    </a>
                    <p class="text-sm leading-relaxed mb-4">
                        Premium e-commerce template designed for quality and aesthetics. Find your next favorite product here.
                    </p>
                    <div class="flex space-x-4">
                        <a href="#" class="text-slate-400 hover:text-white transition"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="text-slate-400 hover:text-white transition"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="text-slate-400 hover:text-white transition"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div>
                    <h3 class="text-white font-semibold mb-4">Shop</h3>
                    <ul class="space-y-2 text-sm">
                        <li><a href="shop.html" class="hover:text-white transition">All Products</a></li>
                        <li><a href="shop.html?cat=Furniture" class="hover:text-white transition">Furniture</a></li>
                        <li><a href="shop.html?cat=Electronics" class="hover:text-white transition">Electronics</a></li>
                        <li><a href="shop.html?cat=Fashion" class="hover:text-white transition">Fashion</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-white font-semibold mb-4">Support</h3>
                    <ul class="space-y-2 text-sm">
                        <li><a href="contact.html" class="hover:text-white transition">Contact Us</a></li>
                        <li><a href="#" class="hover:text-white transition">FAQs</a></li>
                        <li><a href="#" class="hover:text-white transition">Shipping & Returns</a></li>
                        <li><a href="#" class="hover:text-white transition">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-white font-semibold mb-4">Newsletter</h3>
                    <p class="text-sm mb-4">Subscribe to get special offers and updates.</p>
                    <form id="newsletter-form" class="flex flex-col space-y-2">
                        <input type="email" placeholder="Enter your email" required class="px-4 py-2 bg-slate-800 border border-slate-700 rounded-md focus:outline-none focus:border-indigo-500 text-white text-sm">
                        <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition text-sm font-medium">Subscribe</button>
                    </form>
                </div>
            </div>
            <div class="border-t border-slate-800 pt-8 text-sm text-center">
                <p>&copy; 2023 ShopSphere. All rights reserved. Demo Project.</p>
            </div>
        </div>
    </footer>
    `;

    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed successfully!', 'success');
        e.target.reset();
    });
}

// Generate Product Card HTML
function getProductCardHTML(product) {
    const isWishlisted = Storage.getWishlist().includes(product.id);
    return `
    <div class="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full fade-in">
        <div class="relative overflow-hidden aspect-[4/3]">
            <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.title}" class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500">
            </a>
            ${product.isNew ? `<span class="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">NEW</span>` : ''}
            ${product.isFeatured && !product.isNew ? `<span class="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">HOT</span>` : ''}
            
            <button onclick="toggleWishlist(${product.id})" class="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition z-10">
                <i class="${isWishlisted ? 'fas text-red-500' : 'far text-slate-400'} fa-heart"></i>
            </button>
        </div>
        <div class="p-4 flex flex-col flex-grow">
            <div class="text-xs text-slate-400 mb-1 uppercase tracking-wider">${product.category}</div>
            <h3 class="font-semibold text-slate-800 mb-1 leading-tight truncate">
                <a href="product.html?id=${product.id}">${product.title}</a>
            </h3>
            <div class="flex items-center mb-2">
                <div class="flex text-yellow-400 text-xs">
                    ${getStarRatingHTML(product.rating)}
                </div>
                <span class="text-xs text-slate-400 ml-1">(${product.ratingCount})</span>
            </div>
            <div class="mt-auto flex items-center justify-between">
                <span class="text-lg font-bold text-slate-900">$${product.price.toFixed(2)}</span>
                <button onclick="quickAddToCart(${product.id})" class="text-indigo-600 font-medium text-sm hover:underline">Add to Cart</button>
            </div>
        </div>
    </div>
    `;
}

// Star Rating Helper
function getStarRatingHTML(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) stars += '<i class="fas fa-star"></i>';
        else if (i - 0.5 === rating) stars += '<i class="fas fa-star-half-alt"></i>';
        else stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

/* =========================================
   4. CORE FUNCTIONALITIES
   ========================================= */

// Toast Notification
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle text-green-500' : 'fa-exclamation-circle text-red-500'} text-lg"></i>
        <span class="font-medium text-slate-700">${message}</span>
    `;

    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Wishlist Logic
window.toggleWishlist = (id) => {
    let list = Storage.getWishlist();
    if (list.includes(id)) {
        list = list.filter(itemId => itemId !== id);
        showToast('Removed from Wishlist', 'success');
    } else {
        list.push(id);
        showToast('Added to Wishlist', 'success');
    }
    Storage.saveWishlist(list);
    
    // Update UI without reload
    renderHeader(); 
    if(document.getElementById('product-grid')) initShop(); // Re-render grid to update heart icon
    if(window.location.pathname.includes('wishlist.html')) initWishlist(); // Re-render wishlist page
};

// Cart Logic
// Key: id-variantStr
window.quickAddToCart = (id) => {
    const product = products.find(p => p.id === id);
    // Default variants for quick add
    const defaultVariants = {};
    if(product.variants) {
        for(const key in product.variants) {
            defaultVariants[key] = product.variants[key][0];
        }
    }
    addToCart(product, defaultVariants, 1);
};

function addToCart(product, variants, qty) {
    let cart = Storage.getCart();
    const variantKey = Object.values(variants).join('-');
    const cartItemKey = `${product.id}-${variantKey}`;
    
    const existingItemIndex = cart.findIndex(item => item.key === cartItemKey);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].qty += qty;
    } else {
        cart.push({
            productId: product.id,
            key: cartItemKey,
            title: product.title,
            price: product.price,
            image: product.image,
            variants: variants,
            qty: qty
        });
    }

    Storage.saveCart(cart);
    renderHeader();
    showToast('Added to Cart');
}

/* =========================================
   5. PAGE SPECIFIC INIT
   ========================================= */

// Loader
function hideLoader() {
    const loader = document.getElementById('loader');
    if(loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }
}

// Router Logic
document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    
    const path = window.location.pathname;

    if (path.includes('index.html') || path === '/') initHome();
    else if (path.includes('shop.html')) initShop();
    else if (path.includes('product.html')) initProductDetail();
    else if (path.includes('cart.html')) initCart();
    else if (path.includes('wishlist.html')) initWishlist();
    else if (path.includes('checkout.html')) initCheckout();

    setTimeout(hideLoader, 300);
});

// --- Home Page ---
function initHome() {
    // Featured Products (First 4)
    const featuredContainer = document.getElementById('featured-products');
    if(featuredContainer) {
        featuredContainer.innerHTML = products.slice(0, 4).map(getProductCardHTML).join('');
    }
    
    // New Arrivals (Filter isNew)
    const newContainer = document.getElementById('new-arrivals');
    if(newContainer) {
        newContainer.innerHTML = products.filter(p => p.isNew).slice(0, 4).map(getProductCardHTML).join('');
    }
}

// --- Shop Page ---
function initShop() {
    const grid = document.getElementById('product-grid');
    const params = new URLSearchParams(window.location.search);
    const search = params.get('search')?.toLowerCase();
    const cat = params.get('cat');

    let filtered = products;

    // Filter
    if (search) {
        document.getElementById('search-input').value = search;
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(search) || 
            p.tags.some(t => t.includes(search)) ||
            p.category.toLowerCase().includes(search)
        );
    }
    if (cat) {
        filtered = filtered.filter(p => p.category === cat);
    }

    // Sort
    const sortVal = document.getElementById('sort-select')?.value;
    if (sortVal === 'low-high') filtered.sort((a,b) => a.price - b.price);
    else if (sortVal === 'high-low') filtered.sort((a,b) => b.price - a.price);
    
    // Render
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-20 text-slate-500">No products found.</div>`;
    } else {
        grid.innerHTML = filtered.map(getProductCardHTML).join('');
    }

    // Event Listeners for Filters
    document.getElementById('sort-select')?.addEventListener('change', initShop);
    document.getElementById('search-input')?.addEventListener('input', (e) => {
        // Simple debounce could go here, but strictly re-calling init logic with manual filter for demo
    });
}

// --- Product Detail Page ---
function initProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = products.find(p => p.id === id);

    if (!product) {
        window.location.href = '404.html';
        return;
    }

    document.title = `${product.title} | ShopSphere`;

    // Render Info
    document.getElementById('main-image').src = product.image;
    document.getElementById('product-title').textContent = product.title;
    document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('product-desc').textContent = product.description;
    document.getElementById('product-category').textContent = product.category;
    document.getElementById('rating-display').innerHTML = getStarRatingHTML(product.rating) + ` <span class="text-sm text-slate-500">(${product.ratingCount} reviews)</span>`;

    // Render Variants
    const variantsContainer = document.getElementById('variants-container');
    let selectedVariants = {};
    
    if (product.variants) {
        for (const [key, values] of Object.entries(product.variants)) {
            selectedVariants[key] = values[0]; // Default select first
            
            const div = document.createElement('div');
            div.className = 'mb-4';
            div.innerHTML = `
                <label class="block text-sm font-medium text-slate-700 mb-2 capitalize">${key}</label>
                <div class="flex space-x-2" id="variant-${key}">
                    ${values.map((val, idx) => `
                        <button class="variant-btn border ${idx === 0 ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 hover:border-slate-300'} rounded-md px-3 py-1 text-sm transition" data-key="${key}" data-val="${val}">
                            ${val}
                        </button>
                    `).join('')}
                </div>
            `;
            variantsContainer.appendChild(div);
        }
    }

    // Variant Selection Logic
    variantsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('variant-btn')) {
            const key = e.target.dataset.key;
            const val = e.target.dataset.val;
            
            // Update State
            selectedVariants[key] = val;
            
            // Update UI
            document.querySelectorAll(`#variant-${key} .variant-btn`).forEach(btn => {
                btn.className = 'variant-btn border border-slate-200 hover:border-slate-300 rounded-md px-3 py-1 text-sm transition';
            });
            e.target.className = 'variant-btn border border-indigo-600 bg-indigo-50 text-indigo-700 rounded-md px-3 py-1 text-sm transition';
        }
    });

    // Add to Cart
    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        const qty = parseInt(document.getElementById('qty-input').value) || 1;
        addToCart(product, selectedVariants, qty);
    });

    // Related Products
    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    document.getElementById('related-products').innerHTML = related.map(getProductCardHTML).join('');
}

// --- Cart Page ---
function initCart() {
    const container = document.getElementById('cart-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTotal = document.getElementById('summary-total');
    let cart = Storage.getCart();

    function renderCart() {
        if (cart.length === 0) {
            container.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-slate-500">Your cart is empty. <a href="shop.html" class="text-indigo-600 hover:underline">Continue Shopping</a></td></tr>`;
            summarySubtotal.textContent = '$0.00';
            summaryTotal.textContent = '$0.00';
            return;
        }

        container.innerHTML = cart.map((item, index) => {
            const variantStr = Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(', ');
            return `
            <tr class="border-b border-slate-100 last:border-0">
                <td class="py-4">
                    <div class="flex items-center">
                        <img src="${item.image}" class="w-16 h-16 object-cover rounded mr-4">
                        <div>
                            <div class="font-medium text-slate-800">${item.title}</div>
                            <div class="text-xs text-slate-500 capitalize">${variantStr}</div>
                        </div>
                    </div>
                </td>
                <td class="py-4 text-slate-600">$${item.price.toFixed(2)}</td>
                <td class="py-4">
                    <div class="flex items-center border border-slate-200 rounded max-w-[100px]">
                        <button onclick="updateCartQty(${index}, -1)" class="px-2 py-1 text-slate-500 hover:bg-slate-50">-</button>
                        <input type="text" readonly value="${item.qty}" class="w-full text-center text-sm focus:outline-none">
                        <button onclick="updateCartQty(${index}, 1)" class="px-2 py-1 text-slate-500 hover:bg-slate-50">+</button>
                    </div>
                </td>
                <td class="py-4 font-medium text-slate-800">$${(item.price * item.qty).toFixed(2)}</td>
                <td class="py-4 text-right">
                    <button onclick="removeCartItem(${index})" class="text-red-400 hover:text-red-600"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
            `;
        }).join('');

        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
        summaryTotal.textContent = `$${(subtotal + 10).toFixed(2)}`; // +10 Shipping
    }

    window.updateCartQty = (index, change) => {
        if (cart[index].qty + change > 0) {
            cart[index].qty += change;
            Storage.saveCart(cart);
            renderCart();
            renderHeader(); // Update icon bubble
        }
    };

    window.removeCartItem = (index) => {
        cart.splice(index, 1);
        Storage.saveCart(cart);
        renderCart();
        renderHeader();
        showToast('Item removed');
    };

    renderCart();
}

// --- Wishlist Page ---
function initWishlist() {
    const list = Storage.getWishlist();
    const container = document.getElementById('wishlist-grid');
    
    if (list.length === 0) {
        container.innerHTML = `<div class="col-span-full text-center py-10 text-slate-500">Your wishlist is empty.</div>`;
        return;
    }

    const wishedProducts = products.filter(p => list.includes(p.id));
    container.innerHTML = wishedProducts.map(getProductCardHTML).join('');
}

// --- Checkout Page ---
function initCheckout() {
    const cart = Storage.getCart();
    if(cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    // Render Order Summary
    const summaryList = document.getElementById('order-summary-list');
    const totalEl = document.getElementById('checkout-total');
    let total = 0;

    summaryList.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="flex justify-between text-sm mb-2">
                <span class="text-slate-600">${item.title} x ${item.qty}</span>
                <span class="font-medium">$${(item.price * item.qty).toFixed(2)}</span>
            </div>
        `;
    }).join('');

    totalEl.textContent = `$${(total + 10).toFixed(2)}`; // +10 shipping

    // Form Handle
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        // Validation handled by HTML5 required attribute for demo
        
        // Success
        localStorage.removeItem('shopSphere_cart'); // Clear cart
        document.body.innerHTML = `
            <div class="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <div class="bg-white p-8 rounded-lg shadow-lg text-center max-w-md">
                    <div class="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                        <i class="fas fa-check"></i>
                    </div>
                    <h2 class="text-2xl font-bold text-slate-800 mb-2">Order Placed!</h2>
                    <p class="text-slate-600 mb-6">Thank you for your purchase. Your order #89231 is being processed.</p>
                    <a href="index.html" class="inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition">Back to Home</a>
                </div>
            </div>
        `;
    });
}