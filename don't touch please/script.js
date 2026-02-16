// ============================================
// STATE MODULE - Centralized state management
// ============================================
const state = {
    products: [],
    cart: JSON.parse(localStorage.getItem('luxe_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('luxe_wishlist')) || [],
    sellerProducts: JSON.parse(localStorage.getItem('luxe_seller_products')) || [],
    user: JSON.parse(localStorage.getItem('luxe_user')) || null,
    filters: {
        category: 'all',
        brand: 'all',
        price: 'all',
        size: 'all'
    },
    sortBy: 'featured',
    searchQuery: '',
    currentProduct: null,
    selectedSize: null,
    selectedColor: null,
    quantity: 1
};

// ============================================
// PRODUCT MODULE - Product data and rendering
// ============================================
const productModule = {
    // Product catalog
    catalog: [
        {
            id: 'p1',
            brand: 'Maison de Luxe',
            name: 'Silk Evening Wrap',
            category: 'dresses',
            price: 890,
            images: [
                'https://images.unsplash.com/photo-1539109136881-3be06109477a?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Black', 'Navy', 'Burgundy'],
            stock: {
                'XS-Black': 5, 'XS-Navy': 3, 'XS-Burgundy': 0,
                'S-Black': 8, 'S-Navy': 6, 'S-Burgundy': 4,
                'M-Black': 10, 'M-Navy': 7, 'M-Burgundy': 5,
                'L-Black': 6, 'L-Navy': 4, 'L-Burgundy': 2
            },
            description: 'An ethereal evening wrap crafted from pure silk charmeuse. Features delicate draping and an effortless silhouette perfect for elevated occasions.'
        },
        {
            id: 'p2',
            brand: 'Ethereal',
            name: 'Sculpted Blazer',
            category: 'blazers',
            price: 1250,
            images: [
                'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1539109136881-3be06109477a?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            colors: ['Ivory', 'Charcoal', 'Camel'],
            stock: {
                'XS-Ivory': 4, 'XS-Charcoal': 5, 'XS-Camel': 3,
                'S-Ivory': 7, 'S-Charcoal': 9, 'S-Camel': 6,
                'M-Ivory': 8, 'M-Charcoal': 10, 'M-Camel': 7,
                'L-Ivory': 5, 'L-Charcoal': 8, 'L-Camel': 4,
                'XL-Ivory': 3, 'XL-Charcoal': 6, 'XL-Camel': 2
            },
            description: 'Architectural tailoring meets contemporary elegance. This structured blazer features sharp shoulders and a nipped waist for a powerful silhouette.'
        },
        {
            id: 'p3',
            brand: 'Atelier Noir',
            name: 'Leather Trench',
            category: 'dresses',
            price: 2100,
            images: [
                'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['S', 'M', 'L'],
            colors: ['Black', 'Chocolate'],
            stock: {
                'S-Black': 3, 'S-Chocolate': 2,
                'M-Black': 5, 'M-Chocolate': 4,
                'L-Black': 4, 'L-Chocolate': 3
            },
            description: 'A statement piece in buttery Italian leather. Double-breasted design with a belted waist for timeless sophistication.'
        },
        {
            id: 'p4',
            brand: 'Lumière',
            name: 'Crystal Embellished Gown',
            category: 'dresses',
            price: 3500,
            images: [
                'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M'],
            colors: ['Silver', 'Champagne', 'Rose Gold'],
            stock: {
                'XS-Silver': 2, 'XS-Champagne': 1, 'XS-Rose Gold': 2,
                'S-Silver': 3, 'S-Champagne': 3, 'S-Rose Gold': 2,
                'M-Silver': 2, 'M-Champagne': 2, 'M-Rose Gold': 1
            },
            description: 'Red carpet elegance with hand-applied Swarovski crystals. Fluid silhouette that catches the light beautifully.'
        },
        {
            id: 'p5',
            brand: 'Maison de Luxe',
            name: 'Cashmere Wrap Coat',
            category: 'blazers',
            price: 1890,
            images: [
                'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Camel', 'Grey', 'Black'],
            stock: {
                'S-Camel': 6, 'S-Grey': 5, 'S-Black': 7,
                'M-Camel': 8, 'M-Grey': 7, 'M-Black': 9,
                'L-Camel': 5, 'L-Grey': 6, 'L-Black': 8,
                'XL-Camel': 3, 'XL-Grey': 4, 'XL-Black': 5
            },
            description: 'Luxurious 100% cashmere in a relaxed wrap silhouette. Perfect layering piece for transitional seasons.'
        },
        {
            id: 'p6',
            brand: 'Ethereal',
            name: 'Satin Slip Dress',
            category: 'dresses',
            price: 680,
            images: [
                'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Blush', 'Sage', 'Black'],
            stock: {
                'XS-Blush': 4, 'XS-Sage': 3, 'XS-Black': 5,
                'S-Blush': 7, 'S-Sage': 6, 'S-Black': 8,
                'M-Blush': 6, 'M-Sage': 5, 'M-Black': 7,
                'L-Blush': 4, 'L-Sage': 3, 'L-Black': 5
            },
            description: 'Minimalist elegance in luxe silk satin. Bias-cut for a flattering drape with adjustable straps.'
        },
        {
            id: 'p7',
            brand: 'Atelier Noir',
            name: 'Quilted Leather Bag',
            category: 'accessories',
            price: 1450,
            images: [
                'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['One Size'],
            colors: ['Black', 'Burgundy', 'Navy'],
            stock: {
                'One Size-Black': 15,
                'One Size-Burgundy': 8,
                'One Size-Navy': 10
            },
            description: 'Iconic quilted design in supple lambskin. Chain strap can be worn long or doubled.'
        },
        {
            id: 'p8',
            brand: 'Lumière',
            name: 'Pointed Toe Pumps',
            category: 'footwear',
            price: 795,
            images: [
                'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=800&q=80'
            ],
            sizes: ['36', '37', '38', '39', '40'],
            colors: ['Black', 'Nude', 'Red'],
            stock: {
                '36-Black': 4, '36-Nude': 3, '36-Red': 2,
                '37-Black': 6, '37-Nude': 5, '37-Red': 4,
                '38-Black': 8, '38-Nude': 7, '38-Red': 6,
                '39-Black': 6, '39-Nude': 5, '39-Red': 4,
                '40-Black': 4, '40-Nude': 3, '40-Red': 2
            },
            description: 'Classic elegance with a 4-inch heel. Italian craftsmanship in buttery leather.'
        }
    ],

    // Initialize products
    init() {
        state.products = [...this.catalog];
        this.render();
    },

    // Apply search
    search(query) {
        state.searchQuery = query.toLowerCase();
        this.applyFiltersAndSort();
    },

    // Apply sorting
    sort(sortBy) {
        state.sortBy = sortBy;
        this.applyFiltersAndSort();
    },

    // Apply all filters, search, and sorting
    applyFiltersAndSort() {
        let filtered = [...this.catalog];

        // Apply search
        if (state.searchQuery) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(state.searchQuery) ||
                p.brand.toLowerCase().includes(state.searchQuery) ||
                p.category.toLowerCase().includes(state.searchQuery) ||
                p.description.toLowerCase().includes(state.searchQuery)
            );
        }

        // Apply filters
        if (state.filters.category !== 'all') {
            filtered = filtered.filter(p => p.category === state.filters.category);
        }

        if (state.filters.brand !== 'all') {
            filtered = filtered.filter(p => p.brand === state.filters.brand);
        }

        if (state.filters.price !== 'all') {
            const [min, max] = this.getPriceRange(state.filters.price);
            filtered = filtered.filter(p => p.price >= min && (max ? p.price <= max : true));
        }

        if (state.filters.size !== 'all') {
            filtered = filtered.filter(p => p.sizes.includes(state.filters.size));
        }

        // Apply sorting
        switch(state.sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filtered.sort((a, b) => b.id.localeCompare(a.id));
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default: // featured
                break;
        }

        state.products = filtered;
        this.render();
    },

    // Get price range helper
    getPriceRange(value) {
        const ranges = {
            '0-500': [0, 500],
            '500-1000': [500, 1000],
            '1000-2000': [1000, 2000],
            '2000+': [2000, null]
        };
        return ranges[value] || [0, null];
    },

    // Render products to grid
    render(products = state.products) {
        const grid = document.getElementById('product-grid');
        const showWishlist = state.user && state.user.role === 'buyer';
        
        grid.innerHTML = products.map(product => `
            <div class="product-card" data-reveal data-product-id="${product.id}">
                <div class="image-wrapper">
                    ${showWishlist ? `
                        <button class="wishlist-btn ${state.wishlist.includes(product.id) ? 'active' : ''}" data-product-id="${product.id}">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                        </button>
                    ` : ''}
                    <img src="${product.images[0]}" alt="${product.name}" class="img-main">
                    <div class="quick-view" data-product-id="${product.id}">Quick View</div>
                </div>
                <div class="product-info">
                    <span class="brand">${product.brand}</span>
                    <h3 class="title">${product.name}</h3>
                    <p class="price">$${product.price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');

        // Re-attach event listeners
        this.attachEvents();
        uiEffectsModule.observeElements();
    },

    // Attach event listeners to dynamic elements
    attachEvents() {
        // Quick view buttons
        document.querySelectorAll('.quick-view').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                modalModule.openQuickView(productId);
            });
        });

        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                this.toggleWishlist(productId);
            });
        });
    },

    // Toggle wishlist
    toggleWishlist(productId) {
        // Check if user is logged in as buyer
        if (!state.user) {
            modalModule.openAuth();
            return;
        }

        if (state.user.role === 'seller') {
            alert('Sellers cannot add items to wishlist');
            return;
        }

        const index = state.wishlist.indexOf(productId);
        if (index > -1) {
            state.wishlist.splice(index, 1);
        } else {
            state.wishlist.push(productId);
        }
        localStorage.setItem('luxe_wishlist', JSON.stringify(state.wishlist));
        this.updateWishlistCount();
        this.render(state.products);
    },

    // Update wishlist count
    updateWishlistCount() {
        document.getElementById('wishlist-count').textContent = state.wishlist.length;
    },

    // Get product by ID
    getById(id) {
        return state.products.find(p => p.id === id);
    }
};

// ============================================
// WISHLIST MODULE - Wishlist page functionality
// ============================================
const wishlistModule = {
    // Show wishlist page
    show() {
        document.querySelector('.hero').style.display = 'none';
        document.getElementById('shop-section').style.display = 'none';
        document.getElementById('seller-dashboard').style.display = 'none';
        document.getElementById('wishlist-section').style.display = 'block';
        this.render();
    },

    // Hide wishlist page
    hide() {
        document.getElementById('wishlist-section').style.display = 'none';
        document.getElementById('checkout-section').style.display = 'none';
        document.querySelector('.hero').style.display = 'flex';
        document.getElementById('shop-section').style.display = 'block';
    },

    // Render wishlist
    render() {
        const grid = document.getElementById('wishlist-grid');
        
        if (state.wishlist.length === 0) {
            grid.innerHTML = '<p class="wishlist-empty">Your wishlist is empty</p>';
            return;
        }

        const wishlistProducts = state.wishlist
            .map(id => productModule.getById(id))
            .filter(p => p !== undefined);

        grid.innerHTML = wishlistProducts.map(product => `
            <div class="wishlist-product product-card" data-reveal data-product-id="${product.id}">
                <div class="image-wrapper">
                    <button class="remove-wishlist-btn" data-product-id="${product.id}">&times;</button>
                    <img src="${product.images[0]}" alt="${product.name}" class="img-main">
                    <div class="quick-view" data-product-id="${product.id}">Quick View</div>
                </div>
                <div class="product-info">
                    <span class="brand">${product.brand}</span>
                    <h3 class="title">${product.name}</h3>
                    <p class="price">$${product.price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');

        this.attachEvents();
        uiEffectsModule.observeElements();
    },

    // Attach events
    attachEvents() {
        // Remove from wishlist
        document.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                productModule.toggleWishlist(productId);
                this.render();
            });
        });

        // Quick view
        document.querySelectorAll('.quick-view').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.dataset.productId;
                modalModule.openQuickView(productId);
            });
        });
    }
};

// ============================================
// CART MODULE - Shopping cart functionality
// ============================================
const cartModule = {
    // Add item to cart
    add(product, size, color, quantity) {
        const cartItem = {
            id: `${product.id}-${size}-${color}`,
            productId: product.id,
            brand: product.brand,
            name: product.name,
            image: product.images[0],
            price: product.price,
            size,
            color,
            quantity
        };

        const existingIndex = state.cart.findIndex(item => item.id === cartItem.id);
        
        if (existingIndex > -1) {
            state.cart[existingIndex].quantity += quantity;
        } else {
            state.cart.push(cartItem);
        }

        this.save();
        this.render();
        this.updateCount();
    },

    // Remove item from cart
    remove(itemId) {
        state.cart = state.cart.filter(item => item.id !== itemId);
        this.save();
        this.render();
        this.updateCount();
    },

    // Update quantity
    updateQuantity(itemId, newQuantity) {
        if (newQuantity < 1) return;
        
        const item = state.cart.find(item => item.id === itemId);
        if (item) {
            item.quantity = newQuantity;
            this.save();
            this.render();
        }
    },

    // Save to localStorage
    save() {
        localStorage.setItem('luxe_cart', JSON.stringify(state.cart));
    },

    // Calculate total
    getTotal() {
        return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    // Update cart count in navbar
    updateCount() {
        const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').textContent = count;
    },

    // Render cart items
    render() {
        const container = document.getElementById('cart-items');
        
        if (state.cart.length === 0) {
            container.innerHTML = '<p class="cart-empty">Your bag is empty</p>';
            document.getElementById('cart-total').textContent = '$0';
            return;
        }

        container.innerHTML = state.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <span class="cart-item-brand">${item.brand}</span>
                    <h4>${item.name}</h4>
                    <div class="cart-item-variant">Size: ${item.size} | Color: ${item.color}</div>
                    <div class="cart-item-controls">
                        <div class="cart-item-quantity">
                            <button class="cart-qty-btn" data-action="decrease" data-item-id="${item.id}">−</button>
                            <span class="cart-item-qty">${item.quantity}</span>
                            <button class="cart-qty-btn" data-action="increase" data-item-id="${item.id}">+</button>
                        </div>
                        <button class="cart-item-remove" data-item-id="${item.id}">Remove</button>
                    </div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
                </div>
            </div>
        `).join('');

        document.getElementById('cart-total').textContent = `$${this.getTotal().toLocaleString()}`;

        // Attach event listeners
        this.attachEvents();
    },

    // Attach event listeners
    attachEvents() {
        document.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = btn.dataset.itemId;
                const action = btn.dataset.action;
                const item = state.cart.find(i => i.id === itemId);
                
                if (item) {
                    const newQty = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
                    this.updateQuantity(itemId, newQty);
                }
            });
        });

        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                this.remove(btn.dataset.itemId);
            });
        });
    },

    // Open cart drawer
    open() {
        document.getElementById('cart-drawer').classList.add('active');
    },

    // Close cart drawer
    close() {
        document.getElementById('cart-drawer').classList.remove('active');
    }
};

// ============================================
// MODAL MODULE - Quick view and auth modals
// ============================================
const modalModule = {
    // Open quick view modal
    openQuickView(productId) {
        const product = productModule.getById(productId);
        if (!product) return;

        state.currentProduct = product;
        state.selectedSize = null;
        state.selectedColor = null;
        state.quantity = 1;

        // Populate modal
        document.getElementById('modal-main-image').src = product.images[0];
        document.getElementById('modal-brand').textContent = product.brand;
        document.getElementById('modal-title').textContent = product.name;
        document.getElementById('modal-price').textContent = `$${product.price.toLocaleString()}`;
        document.getElementById('modal-description').textContent = product.description;

        // Render thumbnails
        const thumbsContainer = document.getElementById('modal-thumbnails');
        thumbsContainer.innerHTML = product.images.map((img, idx) => 
            `<img src="${img}" class="modal-thumbnail ${idx === 0 ? 'active' : ''}" data-index="${idx}">`
        ).join('');

        // Render sizes
        const sizeContainer = document.getElementById('size-selector');
        sizeContainer.innerHTML = product.sizes.map(size => {
            const hasStock = product.colors.some(color => product.stock[`${size}-${color}`] > 0);
            return `<button class="size-btn ${!hasStock ? 'out-of-stock' : ''}" data-size="${size}" ${!hasStock ? 'disabled' : ''}>${size}</button>`;
        }).join('');

        // Render colors
        const colorContainer = document.getElementById('color-selector');
        colorContainer.innerHTML = product.colors.map(color => 
            `<button class="color-btn" data-color="${color}" style="color: ${this.getColorHex(color)}" title="${color}"></button>`
        ).join('');

        // Reset quantity
        document.getElementById('qty-input').value = 1;
        document.getElementById('modal-feedback').textContent = '';

        // Show modal
        document.getElementById('quick-view-modal').classList.add('active');

        // Attach modal events
        this.attachQuickViewEvents();
    },

    // Get color hex for display
    getColorHex(colorName) {
        const colors = {
            'Black': '#000000',
            'White': '#FFFFFF',
            'Navy': '#1a1a2e',
            'Burgundy': '#800020',
            'Ivory': '#fffff0',
            'Charcoal': '#36454f',
            'Camel': '#c19a6b',
            'Chocolate': '#3b2414',
            'Silver': '#c0c0c0',
            'Champagne': '#f7e7ce',
            'Rose Gold': '#b76e79',
            'Grey': '#808080',
            'Blush': '#de5d83',
            'Sage': '#9caf88',
            'Red': '#ff0000',
            'Nude': '#e3bc9a'
        };
        return colors[colorName] || '#cccccc';
    },

    // Attach quick view events
    attachQuickViewEvents() {
        // Thumbnail selection
        document.querySelectorAll('.modal-thumbnail').forEach(thumb => {
            thumb.addEventListener('click', () => {
                document.querySelectorAll('.modal-thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                document.getElementById('modal-main-image').src = thumb.src;
            });
        });

        // Size selection
        document.querySelectorAll('.size-btn:not(.out-of-stock)').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.selectedSize = btn.dataset.size;
                this.updateColorAvailability();
            });
        });

        // Color selection
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('out-of-stock')) return;
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.selectedColor = btn.dataset.color;
            });
        });

        // Quantity controls
        document.getElementById('qty-minus').addEventListener('click', () => {
            if (state.quantity > 1) {
                state.quantity--;
                document.getElementById('qty-input').value = state.quantity;
            }
        });

        document.getElementById('qty-plus').addEventListener('click', () => {
            state.quantity++;
            document.getElementById('qty-input').value = state.quantity;
        });

        // Add to bag
        document.getElementById('add-to-bag').addEventListener('click', () => {
            this.handleAddToBag();
        });
    },

    // Update color availability based on selected size
    updateColorAvailability() {
        if (!state.selectedSize || !state.currentProduct) return;

        document.querySelectorAll('.color-btn').forEach(btn => {
            const color = btn.dataset.color;
            const stockKey = `${state.selectedSize}-${color}`;
            const inStock = state.currentProduct.stock[stockKey] > 0;
            
            btn.classList.toggle('out-of-stock', !inStock);
            btn.disabled = !inStock;
        });
    },

    // Handle add to bag
    handleAddToBag() {
        // Check if user is logged in as buyer
        if (!state.user) {
            const feedback = document.getElementById('modal-feedback');
            feedback.className = 'modal-feedback error';
            feedback.textContent = 'Please sign in to add items to your bag';
            return;
        }

        if (state.user.role === 'seller') {
            const feedback = document.getElementById('modal-feedback');
            feedback.className = 'modal-feedback error';
            feedback.textContent = 'Sellers cannot purchase items';
            return;
        }

        const feedback = document.getElementById('modal-feedback');
        feedback.className = 'modal-feedback';
        feedback.textContent = '';

        if (!state.selectedSize) {
            feedback.className = 'modal-feedback error';
            feedback.textContent = 'Please select a size';
            return;
        }

        if (!state.selectedColor) {
            feedback.className = 'modal-feedback error';
            feedback.textContent = 'Please select a color';
            return;
        }

        const stockKey = `${state.selectedSize}-${state.selectedColor}`;
        const available = state.currentProduct.stock[stockKey];

        if (!available || available < state.quantity) {
            feedback.className = 'modal-feedback error';
            feedback.textContent = 'Not enough stock available';
            return;
        }

        // Add to cart
        cartModule.add(state.currentProduct, state.selectedSize, state.selectedColor, state.quantity);

        feedback.className = 'modal-feedback success';
        feedback.textContent = 'Added to bag!';

        setTimeout(() => {
            this.closeQuickView();
            cartModule.open();
        }, 800);
    },

    // Close quick view
    closeQuickView() {
        document.getElementById('quick-view-modal').classList.remove('active');
    },

    // Open auth modal
    openAuth() {
        document.getElementById('auth-modal').classList.add('active');
    },

    // Close auth modal
    closeAuth() {
        document.getElementById('auth-modal').classList.remove('active');
    }
};

// ============================================
// FILTER MODULE - Product filtering
// ============================================
const filterModule = {
    // Initialize filters
    init() {
        this.populateFilters();
        this.attachEvents();
    },

    // Populate filter options dynamically
    populateFilters() {
        // Categories
        const categories = [...new Set(state.products.map(p => p.category))];
        const categoryContainer = document.getElementById('filter-category');
        categoryContainer.innerHTML = `
            <label><input type="radio" name="category" value="all" checked> All</label>
            ${categories.map(cat => 
                `<label><input type="radio" name="category" value="${cat}"> ${this.capitalize(cat)}</label>`
            ).join('')}
        `;

        // Brands
        const brands = [...new Set(state.products.map(p => p.brand))];
        const brandContainer = document.getElementById('filter-brand');
        brandContainer.innerHTML = `
            <label><input type="radio" name="brand" value="all" checked> All</label>
            ${brands.map(brand => 
                `<label><input type="radio" name="brand" value="${brand}"> ${brand}</label>`
            ).join('')}
        `;

        // Sizes
        const allSizes = [...new Set(state.products.flatMap(p => p.sizes))];
        const sizeContainer = document.getElementById('filter-size');
        sizeContainer.innerHTML = `
            <label><input type="radio" name="size" value="all" checked> All</label>
            ${allSizes.map(size => 
                `<label><input type="radio" name="size" value="${size}"> ${size}</label>`
            ).join('')}
        `;
    },

    // Attach filter events
    attachEvents() {
        document.querySelectorAll('#filter-category input, #filter-brand input, #filter-price input, #filter-size input').forEach(input => {
            input.addEventListener('change', () => {
                this.updateFilters();
            });
        });

        // Apply filters button
        document.getElementById('apply-filters').addEventListener('click', () => {
            this.apply();
            if (window.innerWidth <= 1024) {
                this.closeFilterDrawer();
            }
        });
    },

    // Update filter state
    updateFilters() {
        state.filters.category = document.querySelector('input[name="category"]:checked').value;
        state.filters.brand = document.querySelector('input[name="brand"]:checked').value;
        state.filters.price = document.querySelector('input[name="price"]:checked').value;
        state.filters.size = document.querySelector('input[name="size"]:checked').value;
    },

    // Apply filters
    apply() {
        this.updateFilters();
        productModule.applyFiltersAndSort();
    },

    // Get price range from filter value
    getPriceRange(value) {
        const ranges = {
            '0-500': [0, 500],
            '500-1000': [500, 1000],
            '1000-2000': [1000, 2000],
            '2000+': [2000, null]
        };
        return ranges[value] || [0, null];
    },

    // Capitalize string
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    // Open filter drawer (mobile)
    openFilterDrawer() {
        document.getElementById('filters-sidebar').classList.add('active');
    },

    // Close filter drawer
    closeFilterDrawer() {
        document.getElementById('filters-sidebar').classList.remove('active');
    }
};

// ============================================
// CHECKOUT MODULE - Checkout page functionality
// ============================================
const checkoutModule = {
    // Show checkout page
    show() {
        if (state.cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        document.querySelector('.hero').style.display = 'none';
        document.getElementById('shop-section').style.display = 'none';
        document.getElementById('wishlist-section').style.display = 'none';
        document.getElementById('seller-dashboard').style.display = 'none';
        document.getElementById('checkout-section').style.display = 'block';
        
        this.renderOrderSummary();
        window.scrollTo(0, 0);
    },

    // Hide checkout page
    hide() {
        document.getElementById('checkout-section').style.display = 'none';
        document.querySelector('.hero').style.display = 'flex';
        document.getElementById('shop-section').style.display = 'block';
    },

    // Render order summary
    renderOrderSummary() {
        const itemsContainer = document.getElementById('checkout-items');
        const subtotal = cartModule.getTotal();

        itemsContainer.innerHTML = state.cart.map(item => `
            <div class="summary-item">
                <span class="summary-item-name">${item.name} (${item.quantity}x)</span>
                <span>$${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `).join('');

        document.getElementById('checkout-subtotal').textContent = `$${subtotal.toLocaleString()}`;
        document.getElementById('checkout-total').textContent = `$${subtotal.toLocaleString()}`;
    },

    // Process order
    processOrder(formData) {
        // Generate order number
        const orderNumber = 'LX' + Date.now().toString().slice(-8);
        
        // Clear cart
        state.cart = [];
        cartModule.save();
        cartModule.updateCount();
        cartModule.render();

        // Show confirmation
        document.getElementById('order-number').textContent = orderNumber;
        document.getElementById('order-confirmation-modal').classList.add('active');
    }
};

// ============================================
// AUTH MODULE - Authentication simulation
// ============================================
const authModule = {
    // Initialize auth
    init() {
        this.updateUI();
        this.attachEvents();
    },

    // Attach auth events
    attachEvents() {
        // Tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const targetTab = tab.dataset.tab;
                document.getElementById('login-form').style.display = targetTab === 'login' ? 'flex' : 'none';
                document.getElementById('signup-form').style.display = targetTab === 'signup' ? 'flex' : 'none';
            });
        });

        // Login
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login('buyer'); // Default to buyer for demo
        });

        // Signup
        document.getElementById('signup-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const role = document.querySelector('input[name="role"]:checked').value;
            this.signup(role);
        });

        // Auth trigger
        document.querySelector('.auth-trigger').addEventListener('click', (e) => {
            e.preventDefault();
            if (state.user) {
                this.logout();
            } else {
                modalModule.openAuth();
            }
        });
    },

    // Login
    login(role) {
        state.user = { 
            id: 'user_' + Date.now(),
            role, 
            name: 'User' 
        };
        localStorage.setItem('luxe_user', JSON.stringify(state.user));
        modalModule.closeAuth();
        this.updateUI();
    },

    // Signup
    signup(role) {
        state.user = { 
            id: 'user_' + Date.now(),
            role, 
            name: 'User' 
        };
        localStorage.setItem('luxe_user', JSON.stringify(state.user));
        modalModule.closeAuth();
        this.updateUI();
    },

    // Logout
    logout() {
        state.user = null;
        localStorage.removeItem('luxe_user');
        
        // Exit dashboard if currently viewing
        if (document.getElementById('seller-dashboard').style.display !== 'none') {
            sellerModule.exitDashboard();
        }
        
        // Hide wishlist if currently viewing
        if (document.getElementById('wishlist-section').style.display !== 'none') {
            wishlistModule.hide();
        }
        
        this.updateUI();
    },

    // Update UI based on auth state
    updateUI() {
        const authBtn = document.querySelector('.auth-trigger');
        const sellerLink = document.getElementById('nav-seller');
        const buyerLinks = document.querySelectorAll('.buyer-only');
        const guestLinks = document.querySelectorAll('.guest-only');

        if (state.user) {
            authBtn.textContent = 'Sign Out';
            
            if (state.user.role === 'seller') {
                // Seller view - only dashboard
                sellerLink.style.display = 'block';
                buyerLinks.forEach(link => link.style.display = 'none');
                guestLinks.forEach(link => link.style.display = 'none');
            } else {
                // Buyer view - collections, wishlist, bag
                sellerLink.style.display = 'none';
                buyerLinks.forEach(link => link.style.display = 'block');
                guestLinks.forEach(link => link.style.display = 'block');
            }
        } else {
            // Guest view - only collections and sign in
            authBtn.textContent = 'Sign In';
            sellerLink.style.display = 'none';
            buyerLinks.forEach(link => link.style.display = 'none');
            guestLinks.forEach(link => link.style.display = 'block');
        }
    }
};

// ============================================
// SELLER MODULE - Seller dashboard
// ============================================
const sellerModule = {
    // Initialize seller dashboard
    init() {
        this.attachEvents();
    },

    // Get seller ID
    getSellerId() {
        return state.user ? state.user.id || 'default_seller' : null;
    },

    // Get seller products only
    getSellerProducts() {
        return state.sellerProducts.filter(p => p.sellerId === this.getSellerId());
    },

    // Attach seller events
    attachEvents() {
        // Dashboard navigation
        document.querySelectorAll('.dashboard-nav a[data-view]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.dataset.view;
                this.switchView(view);
            });
        });

        // Show dashboard
        document.getElementById('nav-seller').addEventListener('click', (e) => {
            e.preventDefault();
            this.showDashboard();
        });

        // Exit dashboard
        document.getElementById('exit-dashboard').addEventListener('click', (e) => {
            e.preventDefault();
            this.exitDashboard();
        });

        // Add product form
        document.getElementById('add-product-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addProduct(e.target);
        });
    },

    // Show dashboard
    showDashboard() {
        document.getElementById('seller-dashboard').style.display = 'grid';
        document.querySelector('.hero').style.display = 'none';
        document.getElementById('shop-section').style.display = 'none';
        document.getElementById('wishlist-section').style.display = 'none';
        document.getElementById('checkout-section').style.display = 'none';
        this.switchView('overview');
        this.updateStats();
    },

    // Exit dashboard
    exitDashboard() {
        document.getElementById('seller-dashboard').style.display = 'none';
        document.getElementById('checkout-section').style.display = 'none';
        document.querySelector('.hero').style.display = 'flex';
        document.getElementById('shop-section').style.display = 'block';
    },

    // Switch view
    switchView(view) {
        document.querySelectorAll('.dashboard-view').forEach(v => v.style.display = 'none');
        document.getElementById(`view-${view}`).style.display = 'block';
        
        document.querySelectorAll('.dashboard-nav a').forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`[data-view="${view}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        if (view === 'products') {
            this.renderProducts();
        }
    },

    // Update stats
    updateStats() {
        const sellerProducts = this.getSellerProducts();
        document.getElementById('stat-products').textContent = sellerProducts.length;
    },

    // Render seller products
    renderProducts() {
        const tbody = document.getElementById('seller-products-body');
        const noProducts = document.getElementById('no-products');
        const sellerProducts = this.getSellerProducts();

        if (sellerProducts.length === 0) {
            tbody.innerHTML = '';
            noProducts.style.display = 'block';
            return;
        }

        noProducts.style.display = 'none';
        tbody.innerHTML = sellerProducts.map(product => `
            <tr>
                <td><img src="${product.images[0]}" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td>${product.brand}</td>
                <td>${this.capitalize(product.category)}</td>
                <td>$${product.price.toLocaleString()}</td>
                <td class="table-actions">
                    <button class="btn-edit" data-product-id="${product.id}">Edit</button>
                    <button class="btn-delete" data-product-id="${product.id}">Delete</button>
                </td>
            </tr>
        `).join('');

        // Attach events
        document.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', () => {
                this.editProduct(btn.dataset.productId);
            });
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', () => {
                if (confirm('Are you sure you want to delete this product?')) {
                    this.deleteProduct(btn.dataset.productId);
                }
            });
        });
    },

    // Capitalize helper
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    // Edit product
    editProduct(productId) {
        const product = state.sellerProducts.find(p => p.id === productId);
        if (!product) return;

        // Populate edit form
        document.getElementById('edit-product-id').value = product.id;
        document.getElementById('edit-brand').value = product.brand;
        document.getElementById('edit-name').value = product.name;
        document.getElementById('edit-category').value = product.category;
        document.getElementById('edit-price').value = product.price;
        document.getElementById('edit-image').value = product.images[0];
        document.getElementById('edit-description').value = product.description;
        document.getElementById('edit-sizes').value = product.sizes.join(', ');
        document.getElementById('edit-colors').value = product.colors.join(', ');

        this.switchView('edit-product');
    },

    // Update product
    updateProduct(productId, formData) {
        const sizes = formData.get('sizes').split(',').map(s => s.trim());
        const colors = formData.get('colors').split(',').map(c => c.trim());

        // Create stock object
        const stock = {};
        sizes.forEach(size => {
            colors.forEach(color => {
                stock[`${size}-${color}`] = 10;
            });
        });

        // Update in seller products
        const sellerIndex = state.sellerProducts.findIndex(p => p.id === productId);
        if (sellerIndex > -1) {
            state.sellerProducts[sellerIndex] = {
                ...state.sellerProducts[sellerIndex],
                brand: formData.get('brand'),
                name: formData.get('name'),
                category: formData.get('category'),
                price: parseFloat(formData.get('price')),
                images: [formData.get('image')],
                sizes,
                colors,
                stock,
                description: formData.get('description')
            };
            localStorage.setItem('luxe_seller_products', JSON.stringify(state.sellerProducts));
        }

        // Update in main catalog
        const catalogIndex = productModule.catalog.findIndex(p => p.id === productId);
        if (catalogIndex > -1) {
            productModule.catalog[catalogIndex] = { ...state.sellerProducts[sellerIndex] };
            state.products = [...productModule.catalog];
            productModule.applyFiltersAndSort();
        }

        this.updateStats();
        this.switchView('products');
    },

    // Add product
    addProduct(form) {
        const formData = new FormData(form);
        const sizes = formData.get('sizes').split(',').map(s => s.trim());
        const colors = formData.get('colors').split(',').map(c => c.trim());

        // Create stock object
        const stock = {};
        sizes.forEach(size => {
            colors.forEach(color => {
                stock[`${size}-${color}`] = 10; // Default stock
            });
        });

        const newProduct = {
            id: 'sp' + Date.now(),
            sellerId: this.getSellerId(),
            brand: formData.get('brand'),
            name: formData.get('name'),
            category: formData.get('category'),
            price: parseFloat(formData.get('price')),
            images: [formData.get('image')],
            sizes,
            colors,
            stock,
            description: formData.get('description')
        };

        state.sellerProducts.push(newProduct);
        localStorage.setItem('luxe_seller_products', JSON.stringify(state.sellerProducts));
        
        // Add to main product catalog for display
        productModule.catalog.push(newProduct);
        state.products = [...productModule.catalog];
        productModule.applyFiltersAndSort();
        
        form.reset();
        this.updateStats();
        this.switchView('overview');
    },

    // Delete product
    deleteProduct(productId) {
        // Remove from seller products
        const sellerIndex = state.sellerProducts.findIndex(p => p.id === productId);
        if (sellerIndex > -1) {
            state.sellerProducts.splice(sellerIndex, 1);
            localStorage.setItem('luxe_seller_products', JSON.stringify(state.sellerProducts));
        }

        // Remove from main catalog
        const catalogIndex = productModule.catalog.findIndex(p => p.id === productId);
        if (catalogIndex > -1) {
            productModule.catalog.splice(catalogIndex, 1);
            state.products = [...productModule.catalog];
            productModule.applyFiltersAndSort();
        }

        this.updateStats();
        this.renderProducts();
    }
};

// ============================================
// UI EFFECTS MODULE - Animations and effects
// ============================================
const uiEffectsModule = {
    // Initialize UI effects
    init() {
        this.setupScrollEffects();
        this.setupModalClosing();
        this.setupCartDrawer();
        this.setupFilterDrawer();
        this.observeElements();
    },

    // Scroll effects for navbar
    setupScrollEffects() {
        const nav = document.querySelector('.navbar');
        const searchBar = document.querySelector('.nav-search');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.padding = '1rem 5%';
                nav.style.background = 'rgba(15, 15, 18, 0.95)';
                if (searchBar) {
                    searchBar.classList.add('scrolled');
                }
            } else {
                nav.style.padding = '2rem 5%';
                nav.style.background = 'transparent';
                if (searchBar) {
                    searchBar.classList.remove('scrolled');
                }
            }
        });
    },

    // Setup modal closing
    setupModalClosing() {
        // Quick view modal
        document.getElementById('close-quick-view').addEventListener('click', () => {
            modalModule.closeQuickView();
        });

        document.getElementById('quick-view-modal').addEventListener('click', (e) => {
            if (e.target.id === 'quick-view-modal') {
                modalModule.closeQuickView();
            }
        });

        // Auth modal
        document.getElementById('close-auth').addEventListener('click', () => {
            modalModule.closeAuth();
        });

        document.getElementById('auth-modal').addEventListener('click', (e) => {
            if (e.target.id === 'auth-modal') {
                modalModule.closeAuth();
            }
        });
    },

    // Setup cart drawer
    setupCartDrawer() {
        document.getElementById('nav-cart').addEventListener('click', (e) => {
            e.preventDefault();
            cartModule.open();
        });

        document.getElementById('close-cart').addEventListener('click', () => {
            cartModule.close();
        });

        // Checkout button
        document.getElementById('checkout-btn').addEventListener('click', () => {
            cartModule.close();
            checkoutModule.show();
        });
    },

    // Setup filter drawer
    setupFilterDrawer() {
        document.getElementById('mobile-filter-trigger').addEventListener('click', () => {
            filterModule.openFilterDrawer();
        });

        document.getElementById('filter-close').addEventListener('click', () => {
            filterModule.closeFilterDrawer();
        });
    },

    // Observe elements for scroll reveal
    observeElements() {
        const revealElements = document.querySelectorAll('[data-reveal]');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    }
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize modules
    productModule.init();
    productModule.updateWishlistCount();
    cartModule.updateCount();
    cartModule.render();
    filterModule.init();
    authModule.init();
    sellerModule.init();
    uiEffectsModule.init();

    // Load seller products into main catalog
    state.sellerProducts.forEach(product => {
        if (!productModule.catalog.find(p => p.id === product.id)) {
            productModule.catalog.push(product);
        }
    });
    state.products = [...productModule.catalog];
    productModule.render();

    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    const performSearch = () => {
        const query = searchInput.value;
        productModule.search(query);
    };

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Real-time search (debounced)
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(performSearch, 300);
        });
    }

    // Sort functionality
    document.getElementById('sort-select').addEventListener('change', (e) => {
        productModule.sort(e.target.value);
    });

    // Edit product form
    document.getElementById('edit-product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const productId = formData.get('productId');
        sellerModule.updateProduct(productId, formData);
    });

    // Cancel edit
    document.getElementById('cancel-edit').addEventListener('click', () => {
        sellerModule.switchView('products');
    });

    // Hero CTA
    document.getElementById('hero-cta').addEventListener('click', () => {
        document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Navigation handlers
    document.getElementById('nav-collections').addEventListener('click', (e) => {
        e.preventDefault();
        wishlistModule.hide();
        checkoutModule.hide();
        sellerModule.exitDashboard();
        document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('nav-wishlist').addEventListener('click', (e) => {
        e.preventDefault();
        if (state.user && state.user.role === 'buyer') {
            wishlistModule.show();
        }
    });

    // Checkout form
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        checkoutModule.processOrder(formData);
    });

    // Continue shopping button
    document.getElementById('continue-shopping').addEventListener('click', () => {
        document.getElementById('order-confirmation-modal').classList.remove('active');
        checkoutModule.hide();
        document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    });

    console.log('LUXE MARKET initialized');
});