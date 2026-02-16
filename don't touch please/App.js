/* ============================================================================
   LUMIÈRE MARKETPLACE - COMPLETE APPLICATION
   A luxury fashion marketplace with full e-commerce functionality
   ============================================================================ */

/* ------------------------------------------------------------
   MOCK DATA WITH VARIANTS
   ------------------------------------------------------------ */
const MOCK_DATA = {
    products: [
        // Maison Blanc - French luxury (storeId: 1)
        {
            id: 1,
            name: "The Silk Trench",
            price: 450,
            store: "Maison Blanc",
            storeId: 1,
            category: "Outerwear",
            img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
            description: "Exquisitely crafted from premium silk blend. This piece features a tailored silhouette designed to elevate your everyday aesthetic.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Black", "Beige", "Camel"],
                stock: {
                    "XS-Black": 2, "S-Black": 5, "M-Black": 3, "L-Black": 0, "XL-Black": 4,
                    "XS-Beige": 0, "S-Beige": 2, "M-Beige": 4, "L-Beige": 3, "XL-Beige": 1,
                    "XS-Camel": 3, "S-Camel": 6, "M-Camel": 2, "L-Camel": 4, "XL-Camel": 0
                }
            },
            rating: 4.8,
            reviews: []
        },
        {
            id: 4,
            name: "Structure Blazer",
            price: 350,
            store: "Maison Blanc",
            storeId: 1,
            category: "Outerwear",
            img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
            description: "Sharp tailoring meets premium fabric. This blazer is designed for the modern professional.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Black", "Navy", "Tan"],
                stock: {
                    "XS-Black": 2, "S-Black": 4, "M-Black": 6, "L-Black": 3, "XL-Black": 2,
                    "XS-Navy": 3, "S-Navy": 5, "M-Navy": 2, "L-Navy": 4, "XL-Navy": 0,
                    "XS-Tan": 1, "S-Tan": 3, "M-Tan": 0, "L-Tan": 2, "XL-Tan": 1
                }
            },
            rating: 4.7,
            reviews: []
        },
        {
            id: 7,
            name: "Wool Peacoat",
            price: 480,
            store: "Maison Blanc",
            storeId: 1,
            category: "Outerwear",
            img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000&auto=format&fit=crop",
            description: "Classic double-breasted peacoat in Italian wool. Timeless elegance for winter.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Navy", "Charcoal", "Camel"],
                stock: {
                    "XS-Navy": 3, "S-Navy": 5, "M-Navy": 4, "L-Navy": 2, "XL-Navy": 3,
                    "XS-Charcoal": 2, "S-Charcoal": 4, "M-Charcoal": 3, "L-Charcoal": 5, "XL-Charcoal": 1,
                    "XS-Camel": 4, "S-Camel": 3, "M-Camel": 2, "L-Camel": 0, "XL-Camel": 2
                }
            },
            rating: 4.9,
            reviews: []
        },
        {
            id: 8,
            name: "Tailored Trousers",
            price: 195,
            store: "Maison Blanc",
            storeId: 1,
            category: "Bottoms",
            img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop",
            description: "High-waisted tailored trousers with pleated front. Sophisticated and versatile.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Black", "Navy", "Grey"],
                stock: {
                    "XS-Black": 5, "S-Black": 8, "M-Black": 6, "L-Black": 4, "XL-Black": 3,
                    "XS-Navy": 4, "S-Navy": 6, "M-Navy": 7, "L-Navy": 5, "XL-Navy": 2,
                    "XS-Grey": 3, "S-Grey": 5, "M-Grey": 4, "L-Grey": 6, "XL-Grey": 4
                }
            },
            rating: 4.6,
            reviews: []
        },

        // Nord & Co - Scandinavian minimalism (storeId: 2)
        {
            id: 2,
            name: "Cashmere Turtleneck",
            price: 220,
            store: "Nord & Co",
            storeId: 2,
            category: "Knitwear",
            img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop",
            description: "Pure cashmere luxury. Soft, warm, and timeless. Perfect for layering or wearing solo.",
            variants: {
                sizes: ["XS", "S", "M", "L"],
                colors: ["Cream", "Navy", "Black"],
                stock: {
                    "XS-Cream": 4, "S-Cream": 8, "M-Cream": 5, "L-Cream": 2,
                    "XS-Navy": 3, "S-Navy": 0, "M-Navy": 6, "L-Navy": 4,
                    "XS-Black": 5, "S-Black": 7, "M-Black": 3, "L-Black": 8
                }
            },
            rating: 4.9,
            reviews: []
        },
        {
            id: 9,
            name: "Merino Cardigan",
            price: 165,
            store: "Nord & Co",
            storeId: 2,
            category: "Knitwear",
            img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop",
            description: "Lightweight merino wool cardigan. Essential layering piece with clean lines.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Grey", "Oatmeal", "Black"],
                stock: {
                    "XS-Grey": 6, "S-Grey": 9, "M-Grey": 7, "L-Grey": 5, "XL-Grey": 3,
                    "XS-Oatmeal": 5, "S-Oatmeal": 8, "M-Oatmeal": 6, "L-Oatmeal": 4, "XL-Oatmeal": 2,
                    "XS-Black": 7, "S-Black": 10, "M-Black": 8, "L-Black": 6, "XL-Black": 4
                }
            },
            rating: 4.7,
            reviews: []
        },
        {
            id: 10,
            name: "Ribbed Henley",
            price: 95,
            store: "Nord & Co",
            storeId: 2,
            category: "Knitwear",
            img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop",
            description: "Soft ribbed henley in organic cotton. Scandinavian simplicity at its finest.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["White", "Black", "Grey"],
                stock: {
                    "XS-White": 8, "S-White": 12, "M-White": 10, "L-White": 7, "XL-White": 5,
                    "XS-Black": 9, "S-Black": 11, "M-Black": 8, "L-Black": 6, "XL-Black": 4,
                    "XS-Grey": 7, "S-Grey": 10, "M-Grey": 9, "L-Grey": 8, "XL-Grey": 3
                }
            },
            rating: 4.5,
            reviews: []
        },
        {
            id: 11,
            name: "Linen Shirt",
            price: 135,
            store: "Nord & Co",
            storeId: 2,
            category: "Men",
            img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
            description: "Relaxed linen shirt with clean collar. Perfect for warm weather.",
            variants: {
                sizes: ["S", "M", "L", "XL"],
                colors: ["White", "Blue", "Beige"],
                stock: {
                    "S-White": 6, "M-White": 8, "L-White": 5, "XL-White": 3,
                    "S-Blue": 7, "M-Blue": 9, "L-Blue": 6, "XL-Blue": 4,
                    "S-Beige": 5, "M-Beige": 7, "L-Beige": 4, "XL-Beige": 2
                }
            },
            rating: 4.6,
            reviews: []
        },

        // Elara - Contemporary feminine (storeId: 3)
        {
            id: 3,
            name: "Pleated Midi Skirt",
            price: 180,
            store: "Elara",
            storeId: 3,
            category: "Bottoms",
            img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1000&auto=format&fit=crop",
            description: "Elegant pleated midi skirt with a flowing silhouette. Perfect for both office and evening wear.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Black", "Charcoal", "Wine"],
                stock: {
                    "XS-Black": 3, "S-Black": 6, "M-Black": 4, "L-Black": 2, "XL-Black": 1,
                    "XS-Charcoal": 2, "S-Charcoal": 5, "M-Charcoal": 0, "L-Charcoal": 3, "XL-Charcoal": 2,
                    "XS-Wine": 4, "S-Wine": 3, "M-Wine": 5, "L-Wine": 6, "XL-Wine": 0
                }
            },
            rating: 4.6,
            reviews: []
        },
        {
            id: 12,
            name: "Silk Blouse",
            price: 210,
            store: "Elara",
            storeId: 3,
            category: "Women",
            img: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=1000&auto=format&fit=crop",
            description: "Luxurious silk blouse with delicate draping. Effortlessly sophisticated.",
            variants: {
                sizes: ["XS", "S", "M", "L"],
                colors: ["Ivory", "Blush", "Black"],
                stock: {
                    "XS-Ivory": 4, "S-Ivory": 6, "M-Ivory": 5, "L-Ivory": 3,
                    "XS-Blush": 5, "S-Blush": 7, "M-Blush": 4, "L-Blush": 2,
                    "XS-Black": 6, "S-Black": 8, "M-Black": 6, "L-Black": 4
                }
            },
            rating: 4.8,
            reviews: []
        },
        {
            id: 13,
            name: "Wrap Dress",
            price: 245,
            store: "Elara",
            storeId: 3,
            category: "Women",
            img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
            description: "Flattering wrap dress in fluid fabric. From desk to dinner seamlessly.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Navy", "Emerald", "Black"],
                stock: {
                    "XS-Navy": 3, "S-Navy": 5, "M-Navy": 4, "L-Navy": 2, "XL-Navy": 1,
                    "XS-Emerald": 2, "S-Emerald": 4, "M-Emerald": 3, "L-Emerald": 5, "XL-Emerald": 2,
                    "XS-Black": 4, "S-Black": 6, "M-Black": 5, "L-Black": 3, "XL-Black": 2
                }
            },
            rating: 4.7,
            reviews: []
        },
        {
            id: 14,
            name: "High-Waist Culottes",
            price: 165,
            store: "Elara",
            storeId: 3,
            category: "Bottoms",
            img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop",
            description: "Wide-leg culottes with sophisticated drape. Modern and comfortable.",
            variants: {
                sizes: ["XS", "S", "M", "L", "XL"],
                colors: ["Black", "Camel", "Grey"],
                stock: {
                    "XS-Black": 5, "S-Black": 7, "M-Black": 6, "L-Black": 4, "XL-Black": 2,
                    "XS-Camel": 4, "S-Camel": 6, "M-Camel": 5, "L-Camel": 3, "XL-Camel": 1,
                    "XS-Grey": 3, "S-Grey": 5, "M-Grey": 4, "L-Grey": 6, "XL-Grey": 3
                }
            },
            rating: 4.5,
            reviews: []
        },

        // Venture - Premium leather goods (storeId: 4)
        {
            id: 5,
            name: "Leather Loafers",
            price: 290,
            store: "Venture",
            storeId: 4,
            category: "Shoes",
            img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop",
            description: "Handcrafted Italian leather loafers. Comfort meets sophistication.",
            variants: {
                sizes: ["36", "37", "38", "39", "40", "41", "42"],
                colors: ["Black", "Brown"],
                stock: {
                    "36-Black": 2, "37-Black": 4, "38-Black": 5, "39-Black": 3, "40-Black": 6, "41-Black": 2, "42-Black": 1,
                    "36-Brown": 3, "37-Brown": 0, "38-Brown": 4, "39-Brown": 5, "40-Brown": 2, "41-Brown": 3, "42-Brown": 4
                }
            },
            rating: 4.8,
            reviews: []
        },
        {
            id: 15,
            name: "Chelsea Boots",
            price: 380,
            store: "Venture",
            storeId: 4,
            category: "Shoes",
            img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1000&auto=format&fit=crop",
            description: "Classic Chelsea boots in premium leather. Timeless style and comfort.",
            variants: {
                sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
                colors: ["Black", "Tan"],
                stock: {
                    "36-Black": 3, "37-Black": 5, "38-Black": 6, "39-Black": 4, "40-Black": 7, "41-Black": 5, "42-Black": 3, "43-Black": 2,
                    "36-Tan": 2, "37-Tan": 4, "38-Tan": 5, "39-Tan": 6, "40-Tan": 4, "41-Tan": 3, "42-Tan": 2, "43-Tan": 1
                }
            },
            rating: 4.9,
            reviews: []
        },
        {
            id: 16,
            name: "Leather Messenger Bag",
            price: 420,
            store: "Venture",
            storeId: 4,
            category: "Accessories",
            img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop",
            description: "Full-grain leather messenger bag with brass hardware. Built to last.",
            variants: {
                sizes: ["One Size"],
                colors: ["Brown", "Black", "Cognac"],
                stock: {
                    "One Size-Brown": 8, "One Size-Black": 6, "One Size-Cognac": 5
                }
            },
            rating: 4.9,
            reviews: []
        },
        {
            id: 17,
            name: "Oxford Shoes",
            price: 340,
            store: "Venture",
            storeId: 4,
            category: "Shoes",
            img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop",
            description: "Classic Oxford shoes with Goodyear welted construction. Formal elegance.",
            variants: {
                sizes: ["38", "39", "40", "41", "42", "43", "44"],
                colors: ["Black", "Brown"],
                stock: {
                    "38-Black": 2, "39-Black": 4, "40-Black": 6, "41-Black": 5, "42-Black": 7, "43-Black": 4, "44-Black": 2,
                    "38-Brown": 3, "39-Brown": 5, "40-Brown": 7, "41-Brown": 6, "42-Brown": 5, "43-Brown": 3, "44-Brown": 1
                }
            },
            rating: 4.8,
            reviews: []
        },

        // Aura Gems - Fine jewelry (storeId: 5)
        {
            id: 6,
            name: "Gold Vermeil Hoops",
            price: 120,
            store: "Aura Gems",
            storeId: 5,
            category: "Accessories",
            img: "https://images.unsplash.com/photo-1630019852942-f89202989a51?q=80&w=1000&auto=format&fit=crop",
            description: "Delicate gold vermeil hoops. Timeless elegance for everyday wear.",
            variants: {
                sizes: ["Small", "Medium", "Large"],
                colors: ["Gold", "Rose Gold"],
                stock: {
                    "Small-Gold": 10, "Medium-Gold": 8, "Large-Gold": 5,
                    "Small-Rose Gold": 6, "Medium-Rose Gold": 12, "Large-Rose Gold": 7
                }
            },
            rating: 4.9,
            reviews: []
        },
        {
            id: 18,
            name: "Pearl Necklace",
            price: 280,
            store: "Aura Gems",
            storeId: 5,
            category: "Accessories",
            img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop",
            description: "Freshwater pearl necklace with gold clasp. Classic sophistication.",
            variants: {
                sizes: ["16 inch", "18 inch", "20 inch"],
                colors: ["White", "Cream"],
                stock: {
                    "16 inch-White": 5, "18 inch-White": 8, "20 inch-White": 4,
                    "16 inch-Cream": 6, "18 inch-Cream": 7, "20 inch-Cream": 3
                }
            },
            rating: 4.8,
            reviews: []
        },
        {
            id: 19,
            name: "Diamond Studs",
            price: 450,
            store: "Aura Gems",
            storeId: 5,
            category: "Accessories",
            img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop",
            description: "Classic diamond stud earrings in white gold. Timeless luxury.",
            variants: {
                sizes: ["0.25ct", "0.5ct", "1ct"],
                colors: ["White Gold", "Yellow Gold"],
                stock: {
                    "0.25ct-White Gold": 8, "0.5ct-White Gold": 6, "1ct-White Gold": 3,
                    "0.25ct-Yellow Gold": 7, "0.5ct-Yellow Gold": 5, "1ct-Yellow Gold": 2
                }
            },
            rating: 5.0,
            reviews: []
        },
        {
            id: 20,
            name: "Silver Chain Bracelet",
            price: 145,
            store: "Aura Gems",
            storeId: 5,
            category: "Accessories",
            img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop",
            description: "Delicate sterling silver chain bracelet. Minimalist elegance.",
            variants: {
                sizes: ["Small", "Medium", "Large"],
                colors: ["Silver"],
                stock: {
                    "Small-Silver": 12, "Medium-Silver": 15, "Large-Silver": 10
                }
            },
            rating: 4.7,
            reviews: []
        },
        {
            id: 21,
            name: "Statement Ring",
            price: 195,
            store: "Aura Gems",
            storeId: 5,
            category: "Accessories",
            img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop",
            description: "Bold statement ring with gemstone accent. Make an impression.",
            variants: {
                sizes: ["6", "7", "8", "9"],
                colors: ["Gold", "Silver"],
                stock: {
                    "6-Gold": 4, "7-Gold": 6, "8-Gold": 5, "9-Gold": 3,
                    "6-Silver": 5, "7-Silver": 7, "8-Silver": 6, "9-Silver": 4
                }
            },
            rating: 4.6,
            reviews: []
        }
    ],

    sellers: [
        { id: 1, name: "Maison Blanc", description: "French-inspired luxury essentials", logo: "MB", rating: 4.8 },
        { id: 2, name: "Nord & Co", description: "Scandinavian minimalism", logo: "N&C", rating: 4.9 },
        { id: 3, name: "Elara", description: "Contemporary feminine pieces", logo: "E", rating: 4.7 },
        { id: 4, name: "Venture", description: "Premium leather goods", logo: "V", rating: 4.8 },
        { id: 5, name: "Aura Gems", description: "Fine jewelry & accessories", logo: "AG", rating: 4.9 }
    ]
};

/* ------------------------------------------------------------
   STATE MANAGEMENT
   ------------------------------------------------------------ */
const state = {
    user: null,
    cart: [],
    wishlist: [],
    orders: [],
    filters: {
        category: null,
        priceMin: 0,
        priceMax: 1000,
        sizes: [],
        colors: [],
        stores: [],
        rating: 0,
        search: ''
    },
    recentlyViewed: [],
    
    init() {
        this.loadFromStorage();
    },

    loadFromStorage() {
        this.user = JSON.parse(localStorage.getItem('luxe_user')) || null;
        this.cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
        this.wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];
        this.orders = JSON.parse(localStorage.getItem('luxe_orders')) || [];
        this.recentlyViewed = JSON.parse(localStorage.getItem('luxe_recently_viewed')) || [];
        
        // Load reviews into products
        const savedReviews = JSON.parse(localStorage.getItem('luxe_reviews')) || {};
        MOCK_DATA.products.forEach(p => {
            if (savedReviews[p.id]) {
                p.reviews = savedReviews[p.id];
            }
        });
    },

    saveToStorage() {
        localStorage.setItem('luxe_user', JSON.stringify(this.user));
        localStorage.setItem('luxe_cart', JSON.stringify(this.cart));
        localStorage.setItem('luxe_wishlist', JSON.stringify(this.wishlist));
        localStorage.setItem('luxe_orders', JSON.stringify(this.orders));
        localStorage.setItem('luxe_recently_viewed', JSON.stringify(this.recentlyViewed));
        
        // Save reviews
        const reviewsData = {};
        MOCK_DATA.products.forEach(p => {
            if (p.reviews && p.reviews.length > 0) {
                reviewsData[p.id] = p.reviews;
            }
        });
        localStorage.setItem('luxe_reviews', JSON.stringify(reviewsData));
    },

    addToRecentlyViewed(productId) {
        this.recentlyViewed = this.recentlyViewed.filter(id => id !== productId);
        this.recentlyViewed.unshift(productId);
        this.recentlyViewed = this.recentlyViewed.slice(0, 6);
        this.saveToStorage();
    }
};

/* ------------------------------------------------------------
   CART MODULE
   ------------------------------------------------------------ */
const cart = {
    add(productId, size, color, quantity = 1) {
        const product = MOCK_DATA.products.find(p => p.id === productId);
        if (!product) return false;

        // Validate variant exists
        const variantKey = `${size}-${color}`;
        const stock = product.variants.stock[variantKey];
        
        if (stock === undefined || stock === 0) {
            app.ui.toast('This variant is out of stock', 'error');
            return false;
        }

        // Check if we have enough stock
        const existingItem = state.cart.find(i => 
            i.id === productId && i.size === size && i.color === color
        );
        const currentQty = existingItem ? existingItem.quantity : 0;
        
        if (currentQty + quantity > stock) {
            app.ui.toast(`Only ${stock} items available`, 'error');
            return false;
        }

        // Add or update cart item
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            state.cart.push({
                id: productId,
                size,
                color,
                quantity,
                price: product.price,
                name: product.name,
                img: product.img,
                store: product.store
            });
        }

        state.saveToStorage();
        this.updateUI();
        app.ui.toast(`Added ${product.name} to bag`);
        return true;
    },

    remove(index) {
        state.cart.splice(index, 1);
        state.saveToStorage();
        this.updateUI();
        this.renderCartItems();
    },

    updateQuantity(index, newQty) {
        if (newQty < 1) {
            this.remove(index);
            return;
        }

        const item = state.cart[index];
        const product = MOCK_DATA.products.find(p => p.id === item.id);
        const variantKey = `${item.size}-${item.color}`;
        const stock = product.variants.stock[variantKey];

        if (newQty > stock) {
            app.ui.toast(`Only ${stock} items available`, 'error');
            return;
        }

        state.cart[index].quantity = newQty;
        state.saveToStorage();
        this.updateUI();
        this.renderCartItems();
    },

    toggleCart() {
        const el = document.getElementById('cart-overlay');
        if (el.classList.contains('open')) {
            el.classList.remove('open');
        } else {
            el.classList.add('open');
            this.renderCartItems();
        }
    },

    updateUI() {
        const count = state.cart.reduce((acc, item) => acc + item.quantity, 0);
        document.getElementById('cart-count').innerText = count;
    },

    getTotal() {
        return state.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    },

    renderCartItems() {
        const container = document.getElementById('cart-items-container');
        const totalEl = document.getElementById('cart-total');
        
        if (state.cart.length === 0) {
            container.innerHTML = '<p class="text-center" style="margin-top: 2rem; color: var(--text-muted)">Your bag is empty.</p>';
            totalEl.innerText = '$0.00';
            return;
        }

        container.innerHTML = state.cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="product-store">${item.store}</div>
                    <div style="font-family: var(--font-head); margin: 0.2rem 0;">${item.name}</div>
                    <div class="cart-item-variant">Size: ${item.size} | Color: ${item.color}</div>
                    <div style="font-weight: 600; margin-top: 0.3rem;">$${item.price}</div>
                    <div class="cart-item-qty">
                        <button class="cart-qty-btn" onclick="app.cart.updateQuantity(${index}, ${item.quantity - 1})">−</button>
                        <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="app.cart.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <i class="ph ph-trash" style="cursor: pointer; color: var(--text-muted);" onclick="app.cart.remove(${index})"></i>
            </div>
        `).join('');
        
        totalEl.innerText = '$' + this.getTotal().toFixed(2);
    },

    clear() {
        state.cart = [];
        state.saveToStorage();
        this.updateUI();
    }
};

/* ------------------------------------------------------------
   WISHLIST MODULE
   ------------------------------------------------------------ */
const wishlist = {
    toggleItem(productId) {
        // Check if user is logged in and is a buyer
        if (!state.user) {
            app.ui.toast('Please login to use wishlist', 'error');
            setTimeout(() => app.router.navigate('/login'), 1000);
            return;
        }

        if (state.user.role !== 'buyer') {
            app.ui.toast('Only buyers can use wishlist', 'error');
            return;
        }

        const index = state.wishlist.indexOf(productId);
        if (index > -1) {
            state.wishlist.splice(index, 1);
            app.ui.toast('Removed from wishlist');
        } else {
            state.wishlist.push(productId);
            app.ui.toast('Added to wishlist');
        }
        state.saveToStorage();
        this.updateUI();
        
        // Update all heart icons on the current page
        document.querySelectorAll('.heart-icon').forEach(el => {
            const pid = parseInt(el.dataset.productId);
            if (pid === productId) {
                if (state.wishlist.includes(pid)) {
                    el.classList.add('active', 'ph-fill');
                } else {
                    el.classList.remove('active', 'ph-fill');
                }
            }
        });

        // If we're on the wishlist overlay, re-render it
        const wishlistOverlay = document.getElementById('wishlist-overlay');
        if (wishlistOverlay && wishlistOverlay.classList.contains('open')) {
            this.render();
        }
    },

    updateUI() {
        const countEl = document.getElementById('wishlist-count');
        if (countEl) {
            countEl.innerText = state.wishlist.length;
        }
    },

    toggleOverlay() {
        // Check if user is logged in and is a buyer
        if (!state.user) {
            app.ui.toast('Please login to use wishlist', 'error');
            setTimeout(() => app.router.navigate('/login'), 1000);
            return;
        }

        if (state.user.role !== 'buyer') {
            app.ui.toast('Only buyers can use wishlist', 'error');
            return;
        }

        const el = document.getElementById('wishlist-overlay');
        if (el.classList.contains('open')) {
            el.classList.remove('open');
        } else {
            el.classList.add('open');
            this.render();
        }
    },

    render() {
        const container = document.getElementById('wishlist-items-container');
        
        if (state.wishlist.length === 0) {
            container.innerHTML = '<p class="text-center" style="margin-top: 2rem; color: var(--text-muted)">Your wishlist is empty.</p>';
            return;
        }

        const products = MOCK_DATA.products.filter(p => state.wishlist.includes(p.id));
        
        container.innerHTML = products.map(p => `
            <div class="cart-item">
                <img src="${p.img}" alt="${p.name}" style="cursor: pointer;" onclick="app.router.navigate('/product', ${p.id})">
                <div style="flex: 1;">
                    <div class="product-store">${p.store}</div>
                    <div style="font-family: var(--font-head); margin: 0.2rem 0; cursor: pointer;" onclick="app.router.navigate('/product', ${p.id})">${p.name}</div>
                    <div style="font-weight: 600;">$${p.price}</div>
                    <button class="btn btn-outline" style="padding: 0.5rem 1rem; margin-top: 0.5rem; font-size: 0.8rem;" 
                            onclick="app.router.navigate('/product', ${p.id})">
                        View Product
                    </button>
                </div>
                <i class="ph ph-trash" style="cursor: pointer; color: var(--text-muted);" onclick="app.wishlist.toggleItem(${p.id})"></i>
            </div>
        `).join('');
    }
};

/* ------------------------------------------------------------
   FILTER & SEARCH MODULE
   ------------------------------------------------------------ */
const filters = {
    applyFilters() {
        let products = [...MOCK_DATA.products];

        // Category filter
        if (state.filters.category) {
            products = products.filter(p => p.category === state.filters.category);
        }

        // Price range
        products = products.filter(p => 
            p.price >= state.filters.priceMin && p.price <= state.filters.priceMax
        );

        // Size filter
        if (state.filters.sizes.length > 0) {
            products = products.filter(p => 
                state.filters.sizes.some(size => p.variants.sizes.includes(size))
            );
        }

        // Color filter
        if (state.filters.colors.length > 0) {
            products = products.filter(p => 
                state.filters.colors.some(color => p.variants.colors.includes(color))
            );
        }

        // Store filter
        if (state.filters.stores.length > 0) {
            products = products.filter(p => state.filters.stores.includes(p.storeId));
        }

        // Rating filter
        if (state.filters.rating > 0) {
            products = products.filter(p => p.rating >= state.filters.rating);
        }

        // Search
        if (state.filters.search) {
            const search = state.filters.search.toLowerCase();
            products = products.filter(p => 
                p.name.toLowerCase().includes(search) ||
                p.description.toLowerCase().includes(search) ||
                p.category.toLowerCase().includes(search) ||
                p.store.toLowerCase().includes(search)
            );
        }

        return products;
    },

    reset() {
        state.filters = {
            category: null,
            priceMin: 0,
            priceMax: 1000,
            sizes: [],
            colors: [],
            stores: [],
            rating: 0,
            search: ''
        };
    }
};

/* ------------------------------------------------------------
   SEARCH MODULE
   ------------------------------------------------------------ */
const search = {
    handleSearch(query) {
        state.filters.search = query;
        if (app.router.currentPath === '/shop') {
            app.views.shop();
        }
    }
};

/* ------------------------------------------------------------
   AUTH MODULE
   ------------------------------------------------------------ */
const auth = {
    checkAuth() {
        if (state.user) {
            if (state.user.role === 'seller') {
                app.router.navigate('/seller-dashboard');
            } else {
                app.router.navigate('/orders');
            }
        } else {
            app.router.navigate('/login');
        }
    },

    login(email, password, role) {
        // Mock login
        state.user = {
            id: Date.now(),
            email,
            role,
            name: role === 'seller' ? 'Maison Blanc' : 'Sarah Johnson'
        };
        state.saveToStorage();
        app.ui.toast(`Welcome back, ${state.user.name}`);
        
        // Update header immediately
        app.ui.updateHeader();
        
        if (role === 'seller') {
            app.router.navigate('/seller-dashboard');
        } else {
            app.router.navigate('/');
        }
    },

    register(email, password, role, name) {
        // Mock registration
        state.user = {
            id: Date.now(),
            email,
            role,
            name
        };
        state.saveToStorage();
        app.ui.toast('Account created successfully!');
        
        // Update header immediately
        app.ui.updateHeader();
        
        if (role === 'seller') {
            app.router.navigate('/seller-dashboard');
        } else {
            app.router.navigate('/');
        }
    },

    logout() {
        state.user = null;
        state.saveToStorage();
        app.ui.toast('Logged out successfully');
        
        // Update header immediately
        app.ui.updateHeader();
        
        app.router.navigate('/login');
    }
};

/* ------------------------------------------------------------
   ORDERS MODULE
   ------------------------------------------------------------ */
const orders = {
    create(shippingInfo, paymentMethod) {
        const order = {
            id: 'ORD-' + Date.now(),
            userId: state.user?.id || 'guest',
            items: [...state.cart],
            total: cart.getTotal(),
            shipping: shippingInfo,
            payment: paymentMethod,
            status: 'Processing',
            createdAt: new Date().toISOString()
        };

        state.orders.push(order);
        state.saveToStorage();
        
        // Clear cart
        cart.clear();
        
        return order;
    },

    getByUser() {
        if (!state.user) return [];
        return state.orders.filter(o => o.userId === state.user.id);
    },

    getBySeller(sellerId) {
        return state.orders.filter(order => 
            order.items.some(item => {
                const product = MOCK_DATA.products.find(p => p.id === item.id);
                return product && product.storeId === sellerId;
            })
        );
    }
};

/* ------------------------------------------------------------
   REVIEWS MODULE
   ------------------------------------------------------------ */
const reviews = {
    add(productId, rating, comment) {
        if (!state.user) {
            app.ui.toast('Please login to leave a review', 'error');
            return false;
        }

        // Check if user has purchased this product
        const hasPurchased = state.orders.some(order => 
            order.items.some(item => item.id === productId)
        );

        if (!hasPurchased && state.user.role !== 'seller') {
            app.ui.toast('You can only review products you\'ve purchased', 'error');
            return false;
        }

        const product = MOCK_DATA.products.find(p => p.id === productId);
        if (!product) return false;

        // Check if user already reviewed
        const existingReview = product.reviews.find(r => r.userId === state.user.id);
        if (existingReview) {
            app.ui.toast('You have already reviewed this product', 'error');
            return false;
        }

        const review = {
            userId: state.user.id,
            userName: state.user.name,
            rating,
            comment,
            date: new Date().toISOString()
        };

        product.reviews.push(review);
        
        // Recalculate average rating
        const avgRating = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;
        product.rating = Math.round(avgRating * 10) / 10;

        state.saveToStorage();
        app.ui.toast('Review submitted successfully!');
        return true;
    },

    canReview(productId) {
        if (!state.user) return false;
        
        const product = MOCK_DATA.products.find(p => p.id === productId);
        if (!product) return false;

        // Check if already reviewed
        const hasReviewed = product.reviews.some(r => r.userId === state.user.id);
        if (hasReviewed) return false;

        // Check if purchased
        const hasPurchased = state.orders.some(order => 
            order.items.some(item => item.id === productId)
        );

        return hasPurchased || state.user.role === 'seller';
    }
};

/* ------------------------------------------------------------
   ROUTER
   ------------------------------------------------------------ */
const router = {
    currentPath: '/',
    
    routes: {
        '/': () => app.views.home(),
        '/shop': () => app.views.shop(),
        '/product': (id) => app.views.product(id),
        '/login': () => app.views.login(),
        '/register': () => app.views.register(),
        '/sellers': () => app.views.sellers(),
        '/seller': (id) => app.views.sellerDetail(id),
        '/seller-dashboard': () => app.views.sellerDashboard(),
        '/seller-products': () => app.views.sellerProducts(),
        '/seller-orders': () => app.views.sellerOrders(),
        '/orders': () => app.views.orders(),
        '/checkout': () => app.views.checkout(),
        '/checkout/shipping': () => app.views.checkoutShipping(),
        '/checkout/payment': () => app.views.checkoutPayment(),
        '/checkout/confirmation': (orderId) => app.views.checkoutConfirmation(orderId)
    },
    
    init() {
        // Handle hash-based routing as fallback for direct access
        if (window.location.hash) {
            const hash = window.location.hash.slice(1); // Remove #
            window.history.replaceState({}, '', hash || '/');
        }

        window.addEventListener('popstate', () => this.handleRoute());
        
        // Prevent default link behavior and use router instead
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href^="/"]') || e.target.closest('a[href^="/"]')) {
                const link = e.target.matches('a') ? e.target : e.target.closest('a');
                if (link.hostname === window.location.hostname) {
                    e.preventDefault();
                    this.navigate(link.pathname);
                }
            }
        });

        this.handleRoute();
    },

    navigate(path, data = null) {
        // Prevent sellers from accessing shopping pages
        if (state.user && state.user.role === 'seller') {
            const sellerRestrictedPaths = ['/', '/shop', '/sellers', '/product', '/checkout', '/orders'];
            if (sellerRestrictedPaths.some(p => path.startsWith(p)) && !path.startsWith('/seller')) {
                path = '/seller-dashboard';
                data = null;
            }
        }

        // Use hash-based routing as fallback for direct URL access
        const url = data ? `${path}?data=${data}` : path;
        
        try {
            window.history.pushState({}, '', url);
        } catch (e) {
            // Fallback to hash routing if pushState fails
            window.location.hash = url;
        }
        
        this.currentPath = path;
        
        if (data) {
            this.routes[path](data);
        } else if (this.routes[path]) {
            this.routes[path]();
        } else {
            this.routes['/']();
        }
        
        window.scrollTo(0, 0);
        
        // Update header based on current user
        app.ui.updateHeader();
        
        // Close mobile menu if open
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav) mobileNav.classList.remove('open');
        
        // Close cart/wishlist
        document.getElementById('cart-overlay').classList.remove('open');
        document.getElementById('wishlist-overlay').classList.remove('open');
    },

    handleRoute() {
        let path = window.location.pathname;
        const urlParams = new URLSearchParams(window.location.search);
        const data = urlParams.get('data');

        // If we're not on the root and get a 404, redirect to home
        // This handles the case when someone directly accesses a URL
        if (path !== '/' && path !== '/pretty_good.html') {
            // For local/GitHub Pages, treat all paths as hash routes
            const hash = window.location.hash.slice(1);
            if (hash) {
                path = hash.split('?')[0];
            } else if (!this.routes[path]) {
                // If route doesn't exist and no hash, might be direct access
                // Store the intended path and redirect to root with hash
                sessionStorage.setItem('intended_path', path);
                window.location.href = '/#' + path;
                return;
            }
        }

        // Check for intended path from session storage (after redirect)
        const intendedPath = sessionStorage.getItem('intended_path');
        if (intendedPath) {
            sessionStorage.removeItem('intended_path');
            path = intendedPath;
        }

        this.currentPath = path;

        // Redirect sellers if they try to access shopping pages directly
        if (state.user && state.user.role === 'seller') {
            const sellerRestrictedPaths = ['/', '/shop', '/sellers', '/product', '/checkout', '/orders'];
            if (sellerRestrictedPaths.some(p => path.startsWith(p)) && !path.startsWith('/seller')) {
                this.navigate('/seller-dashboard');
                return;
            }
        }

        if (data && this.routes[path]) {
            this.routes[path](data);
        } else if (this.routes[path]) {
            this.routes[path]();
        } else {
            this.routes['/']();
        }

        app.ui.updateHeader();
    }
};

/* ------------------------------------------------------------
   UI UTILITIES
   ------------------------------------------------------------ */
const ui = {
    toast(msg, type = 'success') {
        const t = document.getElementById('toast');
        t.innerText = msg;
        t.className = `toast ${type}`;
        t.classList.add('active');
        setTimeout(() => t.classList.remove('active'), 3000);
    },

    showLoading() {
        document.getElementById('loading').classList.remove('hidden');
    },

    hideLoading() {
        document.getElementById('loading').classList.add('hidden');
    },

    toggleMobileMenu() {
        document.getElementById('mobile-nav').classList.toggle('open');
    },

    handleLogoClick() {
        if (state.user && state.user.role === 'seller') {
            app.router.navigate('/seller-dashboard');
        } else {
            app.router.navigate('/');
        }
    },

    updateHeader() {
        const navLinks = document.getElementById('nav-links');
        const navActions = document.getElementById('nav-actions');
        const searchBar = document.getElementById('search-bar');
        const mobileNavLinks = document.getElementById('mobile-nav-links');

        if (state.user && state.user.role === 'seller') {
            // Seller header - minimal navigation
            navLinks.innerHTML = `
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/seller-dashboard')">Dashboard</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/seller-products')">My Products</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/seller-orders')">Orders</a>
            `;

            navActions.innerHTML = `
                <i class="ph ph-user" onclick="app.auth.logout()" style="cursor: pointer;" title="Logout"></i>
            `;

            // Hide search bar for sellers
            searchBar.style.display = 'none';

            // Mobile nav for sellers
            mobileNavLinks.innerHTML = `
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/seller-dashboard'); app.ui.toggleMobileMenu()">Dashboard</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/seller-products'); app.ui.toggleMobileMenu()">My Products</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/seller-orders'); app.ui.toggleMobileMenu()">Orders</a>
                <a href="#" onclick="event.preventDefault(); app.auth.logout(); app.ui.toggleMobileMenu()">Logout</a>
            `;

        } else {
            // Buyer/Guest header - full shopping experience
            navLinks.innerHTML = `
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/')">Home</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/shop')">Collections</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/shop')">New Arrivals</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/sellers')">Stores</a>
            `;

            navActions.innerHTML = `
                <div class="wishlist-icon" onclick="app.wishlist.toggleOverlay()">
                    <i class="ph ph-heart"></i>
                    <span id="wishlist-count" class="wishlist-badge">${state.wishlist.length}</span>
                </div>
                <i class="ph ph-user" onclick="app.auth.checkAuth()" style="cursor: pointer;"></i>
                <div class="cart-icon" onclick="app.cart.toggleCart()">
                    <i class="ph ph-shopping-bag"></i>
                    <span id="cart-count" class="cart-badge">${state.cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
                </div>
            `;

            // Show search bar for buyers
            searchBar.style.display = 'block';

            // Mobile nav for buyers
            mobileNavLinks.innerHTML = `
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/'); app.ui.toggleMobileMenu()">Home</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/shop'); app.ui.toggleMobileMenu()">Collections</a>
                <a href="#" onclick="event.preventDefault(); app.router.navigate('/sellers'); app.ui.toggleMobileMenu()">Stores</a>
                <a href="#" onclick="event.preventDefault(); app.auth.checkAuth(); app.ui.toggleMobileMenu()">Account</a>
            `;
        }
    },

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;
        let html = '';
        
        for (let i = 0; i < fullStars; i++) {
            html += '<i class="ph-fill ph-star"></i>';
        }
        if (hasHalf) {
            html += '<i class="ph-fill ph-star-half"></i>';
        }
        const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            html += '<i class="ph ph-star"></i>';
        }
        
        return html;
    },

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
};

/* ============================================================================
   VIEWS MODULE - Render all pages
   ============================================================================ */
const views = {
    container: document.getElementById('app-content'),

    home() {
        this.container.innerHTML = `
            <section class="hero">
                <div class="hero-content">
                    <h1>Elegance is an Attitude</h1>
                    <p>Discover curated collections from the world's finest independent boutiques.</p>
                    <button class="btn btn-primary" onclick="app.router.navigate('/shop')">Explore Collection</button>
                </div>
            </section>
            
            <div class="container" style="padding: 6rem 2rem;">
                <h2 class="text-center" style="margin-bottom: 3rem;">Trending Now</h2>
                <div class="products-grid">
                    ${MOCK_DATA.products.slice(0, 3).map(p => this.productCard(p)).join('')}
                </div>
            </div>

            ${state.recentlyViewed.length > 0 ? `
                <div class="container" style="padding: 4rem 2rem;">
                    <h2 class="text-center" style="margin-bottom: 3rem;">Recently Viewed</h2>
                    <div class="products-grid">
                        ${state.recentlyViewed.slice(0, 4).map(id => {
                            const p = MOCK_DATA.products.find(prod => prod.id === id);
                            return p ? this.productCard(p) : '';
                        }).join('')}
                    </div>
                </div>
            ` : ''}
        `;
    },

    shop() {
        const filteredProducts = filters.applyFilters();
        
        // Get unique values for filters
        const allSizes = [...new Set(MOCK_DATA.products.flatMap(p => p.variants.sizes))];
        const allColors = [...new Set(MOCK_DATA.products.flatMap(p => p.variants.colors))];
        
        this.container.innerHTML = `
            <div class="container fade-in">
                <div class="page-header">
                    <h1>The Collection</h1>
                    <p style="color:var(--text-muted)">Curated pieces for the modern wardrobe.</p>
                </div>
                
                <div class="shop-layout">
                    <aside class="filter-sidebar">
                        <!-- Category Filter -->
                        <div class="filter-group">
                            <div class="filter-title">Categories</div>
                            <div class="filter-item ${!state.filters.category ? 'active' : ''}" 
                                 onclick="state.filters.category = null; app.views.shop()">
                                All Products
                            </div>
                            ${['Outerwear', 'Knitwear', 'Bottoms', 'Shoes', 'Accessories'].map(cat => `
                                <div class="filter-item ${state.filters.category === cat ? 'active' : ''}" 
                                     onclick="state.filters.category = '${cat}'; app.views.shop()">
                                    ${cat}
                                </div>
                            `).join('')}
                        </div>

                        <!-- Price Range Filter -->
                        <div class="filter-group">
                            <div class="filter-title">Price Range</div>
                            <div class="price-range-wrapper">
                                <input type="range" id="price-range" style="width:100%" 
                                       min="0" max="1000" step="10"
                                       value="${state.filters.priceMax}"
                                       oninput="document.getElementById('price-display').innerText = '$0 - $' + this.value; state.filters.priceMax = parseInt(this.value); app.views.shop()">
                                <div id="price-display" style="margin-top: 0.5rem; color: var(--text-muted); font-size: 0.9rem;">
                                    $0 - $${state.filters.priceMax}
                                </div>
                            </div>
                        </div>

                        <!-- Size Filter -->
                        <div class="filter-group">
                            <div class="filter-title">Sizes</div>
                            ${allSizes.map(size => `
                                <div class="filter-item">
                                    <input type="checkbox" 
                                           ${state.filters.sizes.includes(size) ? 'checked' : ''}
                                           onchange="
                                               if(this.checked) {
                                                   state.filters.sizes.push('${size}');
                                               } else {
                                                   state.filters.sizes = state.filters.sizes.filter(s => s !== '${size}');
                                               }
                                               app.views.shop();
                                           ">
                                    ${size}
                                </div>
                            `).join('')}
                        </div>

                        <!-- Color Filter -->
                        <div class="filter-group">
                            <div class="filter-title">Colors</div>
                            ${allColors.map(color => `
                                <div class="filter-item">
                                    <input type="checkbox" 
                                           ${state.filters.colors.includes(color) ? 'checked' : ''}
                                           onchange="
                                               if(this.checked) {
                                                   state.filters.colors.push('${color}');
                                               } else {
                                                   state.filters.colors = state.filters.colors.filter(c => c !== '${color}');
                                               }
                                               app.views.shop();
                                           ">
                                    ${color}
                                </div>
                            `).join('')}
                        </div>

                        <!-- Store Filter -->
                        <div class="filter-group">
                            <div class="filter-title">Stores</div>
                            ${MOCK_DATA.sellers.map(seller => `
                                <div class="filter-item">
                                    <input type="checkbox" 
                                           ${state.filters.stores.includes(seller.id) ? 'checked' : ''}
                                           onchange="
                                               if(this.checked) {
                                                   state.filters.stores.push(${seller.id});
                                               } else {
                                                   state.filters.stores = state.filters.stores.filter(s => s !== ${seller.id});
                                               }
                                               app.views.shop();
                                           ">
                                    ${seller.name}
                                </div>
                            `).join('')}
                        </div>

                        <!-- Rating Filter -->
                        <div class="filter-group">
                            <div class="filter-title">Minimum Rating</div>
                            ${[4, 4.5, 4.8].map(rating => `
                                <div class="filter-item ${state.filters.rating === rating ? 'active' : ''}" 
                                     onclick="state.filters.rating = ${rating}; app.views.shop()">
                                    ${rating}+ <span style="color: var(--accent);">★</span>
                                </div>
                            `).join('')}
                            <div class="filter-item ${state.filters.rating === 0 ? 'active' : ''}" 
                                 onclick="state.filters.rating = 0; app.views.shop()">
                                All Ratings
                            </div>
                        </div>

                        ${(state.filters.category || state.filters.sizes.length || state.filters.colors.length || state.filters.stores.length || state.filters.rating || state.filters.priceMax < 1000) ? `
                            <button class="btn btn-outline" style="width: 100%; margin-top: 1rem;" 
                                    onclick="app.filters.reset(); app.views.shop()">
                                Clear Filters
                            </button>
                        ` : ''}
                    </aside>
                    
                    <div>
                        ${filteredProducts.length === 0 ? `
                            <div class="empty-state">
                                <i class="ph ph-magnifying-glass"></i>
                                <h3>No products found</h3>
                                <p>Try adjusting your filters</p>
                            </div>
                        ` : `
                            <div style="margin-bottom: 2rem; color: var(--text-muted);">
                                Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? 'product' : 'products'}
                            </div>
                            <div class="products-grid">
                                ${filteredProducts.map(p => this.productCard(p)).join('')}
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    },

    product(id) {
        const productId = parseInt(id);
        const product = MOCK_DATA.products.find(p => p.id === productId);
        if (!product) {
            app.router.navigate('/shop');
            return;
        }

        // Add to recently viewed
        state.addToRecentlyViewed(productId);

        // Selected variant state
        let selectedSize = null;
        let selectedColor = null;
        let quantity = 1;

        const renderVariantSelectors = () => {
            const sizeHTML = product.variants.sizes.map(size => {
                const availableColors = product.variants.colors.filter(color => {
                    const key = `${size}-${color}`;
                    return product.variants.stock[key] > 0;
                });
                const isDisabled = availableColors.length === 0;
                
                return `<button class="size-btn ${selectedSize === size ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}" 
                        ${isDisabled ? 'disabled' : ''}
                        onclick="window.selectSize('${size}')">${size}</button>`;
            }).join('');

            const colorHTML = product.variants.colors.map(color => {
                let isDisabled = true;
                if (selectedSize) {
                    const key = `${selectedSize}-${color}`;
                    isDisabled = !product.variants.stock[key] || product.variants.stock[key] === 0;
                }
                
                return `<button class="color-btn ${selectedColor === color ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}" 
                        ${isDisabled ? 'disabled' : ''}
                        onclick="window.selectColor('${color}')">${color}</button>`;
            }).join('');

            document.getElementById('size-selector').innerHTML = sizeHTML;
            document.getElementById('color-selector').innerHTML = colorHTML;
            
            // Update stock notice
            if (selectedSize && selectedColor) {
                const key = `${selectedSize}-${selectedColor}`;
                const stock = product.variants.stock[key];
                const stockEl = document.getElementById('stock-notice');
                
                if (stock === 0) {
                    stockEl.className = 'stock-notice out-of-stock';
                    stockEl.innerHTML = 'Out of stock';
                } else if (stock <= 5) {
                    stockEl.className = 'stock-notice low-stock';
                    stockEl.innerHTML = `Only ${stock} left in stock`;
                } else {
                    stockEl.className = 'stock-notice';
                    stockEl.innerHTML = 'In stock';
                    stockEl.style.display = 'none';
                }
            }
        };

        // Global functions for variant selection
        window.selectSize = (size) => {
            selectedSize = size;
            selectedColor = null; // Reset color when size changes
            renderVariantSelectors();
            document.getElementById('variant-error').innerHTML = '';
        };

        window.selectColor = (color) => {
            if (!selectedSize) {
                document.getElementById('variant-error').innerHTML = 'Please select a size first';
                return;
            }
            selectedColor = color;
            renderVariantSelectors();
            document.getElementById('variant-error').innerHTML = '';
        };

        window.updateQuantity = (delta) => {
            quantity = Math.max(1, quantity + delta);
            document.getElementById('qty-display').innerText = quantity;
            
            if (selectedSize && selectedColor) {
                const key = `${selectedSize}-${selectedColor}`;
                const stock = product.variants.stock[key];
                if (quantity > stock) {
                    quantity = stock;
                    document.getElementById('qty-display').innerText = quantity;
                }
            }
        };

        window.addToCartFromPDP = () => {
            if (!selectedSize || !selectedColor) {
                document.getElementById('variant-error').innerHTML = 'Please select size and color';
                app.ui.toast('Please select size and color', 'error');
                return;
            }

            const success = cart.add(productId, selectedSize, selectedColor, quantity);
            if (success) {
                // Reset selections
                selectedSize = null;
                selectedColor = null;
                quantity = 1;
                renderVariantSelectors();
                document.getElementById('qty-display').innerText = '1';
            }
        };

        // Review submission
        let selectedRating = 0;
        window.setRating = (rating) => {
            selectedRating = rating;
            for (let i = 1; i <= 5; i++) {
                const star = document.getElementById(`star-${i}`);
                if (star) {
                    if (i <= rating) {
                        star.classList.add('active');
                    } else {
                        star.classList.remove('active');
                    }
                }
            }
        };

        window.submitReview = (e) => {
            e.preventDefault();
            const comment = document.getElementById('review-comment').value;
            
            if (selectedRating === 0) {
                app.ui.toast('Please select a rating', 'error');
                return;
            }

            const success = reviews.add(productId, selectedRating, comment);
            if (success) {
                // Refresh product page
                app.router.navigate('/product', productId);
            }
        };

        this.container.innerHTML = `
            <div class="container pdp-layout fade-in">
                <div class="pdp-gallery">
                    <img src="${product.img}" alt="${product.name}">
                </div>
                
                <div class="pdp-details">
                    <div class="product-store" style="margin-bottom: 1rem; cursor: pointer;" 
                         onclick="app.router.navigate('/seller', ${product.storeId})">
                        ${product.store}
                    </div>
                    <h1>${product.name}</h1>
                    
                    <div class="pdp-rating">
                        <div class="stars">${ui.renderStars(product.rating)}</div>
                        <span class="rating-count">${product.rating} (${product.reviews.length} reviews)</span>
                    </div>
                    
                    <span class="pdp-price">$${product.price}</span>
                    <p class="pdp-desc">${product.description}</p>
                    
                    <div class="option-group">
                        <label>Size *</label>
                        <div class="size-selector" id="size-selector"></div>
                    </div>

                    <div class="option-group">
                        <label>Color *</label>
                        <div class="color-selector" id="color-selector"></div>
                    </div>

                    <div class="option-group">
                        <label>Quantity</label>
                        <div class="quantity-selector">
                            <button class="qty-btn" onclick="updateQuantity(-1)">−</button>
                            <span class="qty-display" id="qty-display">1</span>
                            <button class="qty-btn" onclick="updateQuantity(1)">+</button>
                        </div>
                    </div>

                    <div id="stock-notice" class="stock-notice" style="display: none;"></div>
                    <div id="variant-error" class="error-message"></div>

                    <button class="btn btn-primary" style="width: 100%; margin-top: 2rem;" 
                            onclick="addToCartFromPDP()">
                        Add to Bag - $${product.price}
                    </button>

                    <button class="btn btn-outline" style="width: 100%; margin-top: 1rem;" 
                            onclick="app.wishlist.toggleItem(${product.id})">
                        <i class="ph ph-heart ${state.wishlist.includes(product.id) ? 'ph-fill' : ''}"></i>
                        ${state.wishlist.includes(product.id) ? 'Remove from' : 'Add to'} Wishlist
                    </button>
                </div>
            </div>

            <!-- Reviews Section -->
            <div class="container reviews-section">
                <h2 style="margin-bottom: 2rem;">Customer Reviews</h2>
                
                ${product.reviews.length === 0 ? `
                    <p style="color: var(--text-muted); text-align: center; padding: 2rem;">
                        No reviews yet. Be the first to review this product!
                    </p>
                ` : `
                    ${product.reviews.map(review => `
                        <div class="review-card">
                            <div class="review-header">
                                <div class="reviewer-name">${review.userName}</div>
                                <div class="review-date">${ui.formatDate(review.date)}</div>
                            </div>
                            <div class="review-stars">${ui.renderStars(review.rating)}</div>
                            <div class="review-text">${review.comment}</div>
                        </div>
                    `).join('')}
                `}

                ${reviews.canReview(productId) ? `
                    <div class="review-form">
                        <h3 style="margin-bottom: 1.5rem;">Write a Review</h3>
                        <form onsubmit="submitReview(event)">
                            <div style="margin-bottom: 1.5rem;">
                                <label style="display: block; margin-bottom: 0.5rem;">Rating *</label>
                                <div class="star-rating-input">
                                    ${[1,2,3,4,5].map(i => `
                                        <i class="ph ph-star" id="star-${i}" onclick="setRating(${i})"></i>
                                    `).join('')}
                                </div>
                            </div>
                            <div class="input-group">
                                <label>Your Review *</label>
                                <textarea class="input-field" id="review-comment" rows="4" 
                                          placeholder="Share your experience with this product..." required></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary">Submit Review</button>
                        </form>
                    </div>
                ` : ''}
            </div>
        `;

        // Initialize variant selectors
        renderVariantSelectors();
    },

    productCard(product) {
        const isInWishlist = state.wishlist.includes(product.id);
        
        return `
            <div class="product-card fade-in">
                <div class="product-img-wrapper" onclick="app.router.navigate('/product', ${product.id})">
                    <img src="${product.img}" class="product-img" alt="${product.name}">
                    <div class="product-actions">
                        <i class="ph ${isInWishlist ? 'ph-fill' : ''} ph-heart heart-icon ${isInWishlist ? 'active' : ''}" 
                           data-product-id="${product.id}"
                           style="font-size: 1.5rem; cursor: pointer;" 
                           onclick="event.stopPropagation(); app.wishlist.toggleItem(${product.id}); return false;"></i>
                        <i class="ph ph-bag" style="font-size: 1.5rem; cursor: pointer;" 
                           onclick="event.stopPropagation(); app.router.navigate('/product', ${product.id}); return false;"></i>
                    </div>
                </div>
                <div class="product-info">
                    <div class="product-store" onclick="event.stopPropagation(); app.router.navigate('/seller', ${product.storeId})" 
                         style="cursor: pointer;">
                        ${product.store}
                    </div>
                    <div class="product-title">${product.name}</div>
                    <div class="product-rating">${ui.renderStars(product.rating)} ${product.rating}</div>
                    <div class="product-price">$${product.price}</div>
                </div>
            </div>
        `;
    },

    // Continue in next part...
    
    login() {
        this.container.innerHTML = `
            <div class="auth-container fade-in">
                <h2 class="text-center" style="margin-bottom: 2rem;">Welcome Back</h2>
                <form onsubmit="event.preventDefault(); document.getElementById('login-form').dispatchEvent(new Event('submit-form'));" 
                      id="login-form">
                    <div class="role-selector">
                        <div class="role-option selected" id="buyer-role" onclick="document.querySelectorAll('.role-option').forEach(el => el.classList.remove('selected')); this.classList.add('selected');">
                            <i class="ph ph-shopping-bag" style="font-size: 2rem; display: block; margin-bottom: 0.5rem;"></i>
                            <div>Buyer</div>
                        </div>
                        <div class="role-option" id="seller-role" onclick="document.querySelectorAll('.role-option').forEach(el => el.classList.remove('selected')); this.classList.add('selected');">
                            <i class="ph ph-storefront" style="font-size: 2rem; display: block; margin-bottom: 0.5rem;"></i>
                            <div>Seller</div>
                        </div>
                    </div>
                    
                    <div class="input-group">
                        <label>Email Address</label>
                        <input type="email" class="input-field" id="login-email" placeholder="you@example.com" required>
                    </div>
                    <div class="input-group">
                        <label>Password</label>
                        <input type="password" class="input-field" id="login-password" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%">Sign In</button>
                </form>
                <p class="text-center" style="margin-top: 1.5rem; font-size: 0.9rem;">
                    Don't have an account? <a href="#" onclick="event.preventDefault(); app.router.navigate('/register')" 
                    style="text-decoration: underline; color: var(--accent);">Register</a>
                </p>
            </div>
        `;

        document.getElementById('login-form').addEventListener('submit-form', () => {
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const role = document.getElementById('buyer-role').classList.contains('selected') ? 'buyer' : 'seller';
            app.auth.login(email, password, role);
        });
    },

    register() {
        this.container.innerHTML = `
            <div class="auth-container fade-in">
                <h2 class="text-center" style="margin-bottom: 2rem;">Create Account</h2>
                <form onsubmit="event.preventDefault(); document.getElementById('register-form').dispatchEvent(new Event('submit-form'));" 
                      id="register-form">
                    <div class="role-selector">
                        <div class="role-option selected" id="buyer-role" onclick="document.querySelectorAll('.role-option').forEach(el => el.classList.remove('selected')); this.classList.add('selected');">
                            <i class="ph ph-shopping-bag" style="font-size: 2rem; display: block; margin-bottom: 0.5rem;"></i>
                            <div>Buyer</div>
                        </div>
                        <div class="role-option" id="seller-role" onclick="document.querySelectorAll('.role-option').forEach(el => el.classList.remove('selected')); this.classList.add('selected');">
                            <i class="ph ph-storefront" style="font-size: 2rem; display: block; margin-bottom: 0.5rem;"></i>
                            <div>Seller</div>
                        </div>
                    </div>
                    
                    <div class="input-group">
                        <label>Full Name</label>
                        <input type="text" class="input-field" id="reg-name" placeholder="John Doe" required>
                    </div>
                    <div class="input-group">
                        <label>Email Address</label>
                        <input type="email" class="input-field" id="reg-email" placeholder="you@example.com" required>
                    </div>
                    <div class="input-group">
                        <label>Password</label>
                        <input type="password" class="input-field" id="reg-password" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%">Create Account</button>
                </form>
                <p class="text-center" style="margin-top: 1.5rem; font-size: 0.9rem;">
                    Already have an account? <a href="#" onclick="event.preventDefault(); app.router.navigate('/login')" 
                    style="text-decoration: underline; color: var(--accent);">Sign In</a>
                </p>
            </div>
        `;

        document.getElementById('register-form').addEventListener('submit-form', () => {
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const role = document.getElementById('buyer-role').classList.contains('selected') ? 'buyer' : 'seller';
            app.auth.register(email, password, role, name);
        });
    },

    sellers() {
        this.container.innerHTML = `
            <div class="container fade-in">
                <div class="page-header">
                    <h1>Discover Boutiques</h1>
                    <p style="color:var(--text-muted)">Curated by independent sellers who share our passion for quality.</p>
                </div>
                
                <div class="stores-grid">
                    ${MOCK_DATA.sellers.map(seller => {
                        const productCount = MOCK_DATA.products.filter(p => p.storeId === seller.id).length;
                        return `
                            <div class="store-card" onclick="app.router.navigate('/seller', ${seller.id})">
                                <div class="store-banner"></div>
                                <div class="store-info">
                                    <div class="store-logo">${seller.logo}</div>
                                    <div class="store-name">${seller.name}</div>
                                    <div class="store-desc">${seller.description}</div>
                                    <div class="store-stats">
                                        <span>${productCount} Products</span>
                                        <span>${ui.renderStars(seller.rating)} ${seller.rating}</span>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    sellerDetail(id) {
        const sellerId = parseInt(id);
        const seller = MOCK_DATA.sellers.find(s => s.id === sellerId);
        if (!seller) {
            app.router.navigate('/sellers');
            return;
        }

        const products = MOCK_DATA.products.filter(p => p.storeId === sellerId);

        this.container.innerHTML = `
            <div class="container fade-in">
                <div class="store-header">
                    <div class="store-header-content">
                        <div class="store-header-logo">${seller.logo}</div>
                        <div style="flex: 1;">
                            <h1>${seller.name}</h1>
                            <p style="color: var(--text-muted); margin: 0.5rem 0 1rem;">${seller.description}</p>
                            <div style="display: flex; gap: 2rem; font-size: 0.9rem;">
                                <span>${products.length} Products</span>
                                <span>${ui.renderStars(seller.rating)} ${seller.rating}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 style="margin-bottom: 2rem;">Products from ${seller.name}</h2>
                
                ${products.length === 0 ? `
                    <div class="empty-state">
                        <i class="ph ph-package"></i>
                        <h3>No products yet</h3>
                        <p>This seller hasn't listed any products.</p>
                    </div>
                ` : `
                    <div class="products-grid">
                        ${products.map(p => this.productCard(p)).join('')}
                    </div>
                `}
            </div>
        `;
    },

    sellerDashboard() {
        if (!state.user || state.user.role !== 'seller') {
            app.router.navigate('/login');
            return;
        }

        // Mock seller stats
        const sellerProducts = MOCK_DATA.products.filter(p => p.storeId === 1);
        const sellerOrders = orders.getBySeller(1);
        const totalRevenue = sellerOrders.reduce((acc, o) => acc + o.total, 0);
        const pendingOrders = sellerOrders.filter(o => o.status === 'Processing').length;

        this.container.innerHTML = `
            <div class="container fade-in" style="padding: 4rem 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;">
                    <div>
                        <h1>Seller Dashboard</h1>
                        <p style="color: var(--text-muted);">Welcome back, ${state.user.name}</p>
                    </div>
                    <button class="btn btn-outline" onclick="app.auth.logout()">Logout</button>
                </div>
                
                <div class="dashboard-grid">
                    <div class="stat-card">
                        <div class="stat-label">Total Revenue</div>
                        <div class="stat-val">$${totalRevenue.toFixed(2)}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Total Orders</div>
                        <div class="stat-val">${sellerOrders.length}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Pending Orders</div>
                        <div class="stat-val">${pendingOrders}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-label">Active Products</div>
                        <div class="stat-val">${sellerProducts.length}</div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem;">
                    <div style="background: white; padding: 2rem; border-radius: var(--radius); box-shadow: var(--shadow-sm);">
                        <h3 style="margin-bottom: 1.5rem;">Quick Actions</h3>
                        <div style="display: flex; flex-direction: column; gap: 1rem;">
                            <button class="btn btn-primary" onclick="app.router.navigate('/seller-products')" style="width: 100%;">
                                <i class="ph ph-package"></i> Manage Products
                            </button>
                            <button class="btn btn-outline" onclick="app.router.navigate('/seller-orders')" style="width: 100%;">
                                <i class="ph ph-list-checks"></i> View Orders
                            </button>
                        </div>
                    </div>

                    <div style="background: white; padding: 2rem; border-radius: var(--radius); box-shadow: var(--shadow-sm);">
                        <h3 style="margin-bottom: 1.5rem;">Recent Activity</h3>
                        ${sellerOrders.length === 0 ? `
                            <p style="color: var(--text-muted); text-align: center; padding: 2rem 0;">
                                No recent orders
                            </p>
                        ` : `
                            <div style="display: flex; flex-direction: column; gap: 1rem;">
                                ${sellerOrders.slice(0, 3).map(order => `
                                    <div style="padding: 1rem; background: var(--bg-body); border-radius: 8px;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <span style="font-weight: 600; font-size: 0.9rem;">${order.id}</span>
                                            <span style="color: var(--accent); font-weight: 600;">$${order.total.toFixed(2)}</span>
                                        </div>
                                        <div style="font-size: 0.85rem; color: var(--text-muted);">
                                            ${ui.formatDate(order.createdAt)}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    },

    sellerProducts() {
        if (!state.user || state.user.role !== 'seller') {
            app.router.navigate('/login');
            return;
        }

        const sellerProducts = MOCK_DATA.products.filter(p => p.storeId === 1);

        this.container.innerHTML = `
            <div class="container fade-in" style="padding: 4rem 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;">
                    <h1>My Products</h1>
                    <button class="btn btn-outline" onclick="app.router.navigate('/seller-dashboard')">
                        ← Back to Dashboard
                    </button>
                </div>

                <div style="background: white; padding: 2rem; border-radius: var(--radius); box-shadow: var(--shadow-sm); margin-bottom: 3rem;">
                    <h3 style="margin-bottom: 1.5rem;">Product Inventory</h3>
                    
                    ${sellerProducts.length === 0 ? `
                        <div class="empty-state">
                            <i class="ph ph-package"></i>
                            <h3>No products yet</h3>
                            <p>Start adding products to your store</p>
                        </div>
                    ` : `
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse;">
                                <thead>
                                    <tr style="text-align: left; border-bottom: 2px solid var(--border);">
                                        <th style="padding: 1rem;">Product</th>
                                        <th style="padding: 1rem;">Category</th>
                                        <th style="padding: 1rem;">Price</th>
                                        <th style="padding: 1rem;">Rating</th>
                                        <th style="padding: 1rem;">Stock Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${sellerProducts.map(product => {
                                        const totalStock = Object.values(product.variants.stock).reduce((a, b) => a + b, 0);
                                        return `
                                            <tr style="border-bottom: 1px solid var(--border);">
                                                <td style="padding: 1rem;">
                                                    <div style="display: flex; align-items: center; gap: 1rem;">
                                                        <img src="${product.img}" style="width: 50px; height: 60px; object-fit: cover; border-radius: 4px;">
                                                        <div>
                                                            <div style="font-weight: 600;">${product.name}</div>
                                                            <div style="font-size: 0.85rem; color: var(--text-muted);">ID: ${product.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style="padding: 1rem;">${product.category}</td>
                                                <td style="padding: 1rem; font-weight: 600;">$${product.price}</td>
                                                <td style="padding: 1rem;">
                                                    <div style="display: flex; align-items: center; gap: 0.3rem;">
                                                        <span style="color: var(--accent);">★</span>
                                                        <span>${product.rating}</span>
                                                    </div>
                                                </td>
                                                <td style="padding: 1rem;">
                                                    <span style="color: ${totalStock > 10 ? 'var(--success)' : totalStock > 0 ? 'var(--accent)' : 'var(--error)'}; font-weight: 500;">
                                                        ${totalStock} units
                                                    </span>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    `}
                </div>

                <div style="background: white; padding: 2rem; border-radius: var(--radius); box-shadow: var(--shadow-sm);">
                    <h3 style="margin-bottom: 1.5rem;">Product Gallery</h3>
                    <div class="seller-products-grid">
                        ${sellerProducts.map(p => `
                            <div class="seller-product-card">
                                <img src="${p.img}" alt="${p.name}">
                                <div class="seller-product-info">
                                    <div style="font-weight: 600; margin-bottom: 0.5rem;">${p.name}</div>
                                    <div style="color: var(--accent); font-weight: 600; margin-bottom: 0.3rem;">$${p.price}</div>
                                    <div style="font-size: 0.85rem; color: var(--text-muted);">${p.category}</div>
                                    <div style="font-size: 0.85rem; margin-top: 0.5rem;">
                                        ${ui.renderStars(p.rating)} ${p.rating}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    sellerOrders() {
        if (!state.user || state.user.role !== 'seller') {
            app.router.navigate('/login');
            return;
        }

        const sellerOrders = orders.getBySeller(1);

        this.container.innerHTML = `
            <div class="container fade-in" style="padding: 4rem 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;">
                    <h1>Order Management</h1>
                    <button class="btn btn-outline" onclick="app.router.navigate('/seller-dashboard')">
                        ← Back to Dashboard
                    </button>
                </div>

                ${sellerOrders.length === 0 ? `
                    <div class="empty-state">
                        <i class="ph ph-package"></i>
                        <h3>No orders yet</h3>
                        <p>Orders will appear here when customers purchase your products</p>
                    </div>
                ` : `
                    <div class="orders-grid">
                        ${sellerOrders.map(order => {
                            // Filter only items from this seller
                            const sellerItems = order.items.filter(item => {
                                const product = MOCK_DATA.products.find(p => p.id === item.id);
                                return product && product.storeId === 1;
                            });
                            
                            const sellerTotal = sellerItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

                            return `
                                <div class="order-card">
                                    <div class="order-header">
                                        <div>
                                            <div class="order-id">${order.id}</div>
                                            <div style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.3rem;">
                                                ${ui.formatDate(order.createdAt)}
                                            </div>
                                        </div>
                                        <div class="order-status ${order.status.toLowerCase()}">${order.status}</div>
                                    </div>
                                    
                                    <div style="margin: 1.5rem 0;">
                                        <h4 style="margin-bottom: 1rem; font-size: 0.95rem;">Your Items in this Order:</h4>
                                        ${sellerItems.map(item => `
                                            <div style="display: flex; gap: 1rem; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
                                                <img src="${item.img}" style="width: 60px; height: 75px; object-fit: cover; border-radius: 4px;">
                                                <div style="flex: 1;">
                                                    <div style="font-weight: 600;">${item.name}</div>
                                                    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">
                                                        Size: ${item.size} | Color: ${item.color} | Qty: ${item.quantity}
                                                    </div>
                                                    <div style="font-weight: 600; margin-top: 0.3rem;">$${item.price} × ${item.quantity}</div>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>

                                    <div style="background: var(--bg-body); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                                        <div style="font-size: 0.9rem; font-weight: 600; margin-bottom: 0.5rem;">Shipping Details:</div>
                                        <div style="font-size: 0.85rem; color: var(--text-muted);">
                                            ${order.shipping.name}<br>
                                            ${order.shipping.address}, ${order.shipping.city}<br>
                                            ${order.shipping.phone} | ${order.shipping.email}
                                        </div>
                                    </div>

                                    <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 2px solid var(--border);">
                                        <span style="font-weight: 600;">Your Earnings from this Order</span>
                                        <span style="font-size: 1.3rem; font-weight: 600; color: var(--accent);">$${sellerTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `}
            </div>
        `;
    },

    orders() {
        if (!state.user) {
            app.router.navigate('/login');
            return;
        }

        const userOrders = orders.getByUser();

        this.container.innerHTML = `
            <div class="container fade-in" style="padding: 4rem 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;">
                    <h1>My Orders</h1>
                    <button class="btn btn-outline" onclick="app.auth.logout()">Logout</button>
                </div>

                ${userOrders.length === 0 ? `
                    <div class="empty-state">
                        <i class="ph ph-package"></i>
                        <h3>No orders yet</h3>
                        <p>Start shopping to see your orders here.</p>
                        <button class="btn btn-primary" onclick="app.router.navigate('/shop')" style="margin-top: 2rem;">
                            Browse Products
                        </button>
                    </div>
                ` : `
                    <div class="orders-grid">
                        ${userOrders.map(order => `
                            <div class="order-card">
                                <div class="order-header">
                                    <div>
                                        <div class="order-id">${order.id}</div>
                                        <div style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.3rem;">
                                            ${ui.formatDate(order.createdAt)}
                                        </div>
                                    </div>
                                    <div class="order-status ${order.status.toLowerCase()}">${order.status}</div>
                                </div>
                                
                                <div style="margin: 1.5rem 0;">
                                    ${order.items.map(item => `
                                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
                                            <img src="${item.img}" style="width: 60px; height: 75px; object-fit: cover; border-radius: 4px;">
                                            <div style="flex: 1;">
                                                <div style="font-weight: 500;">${item.name}</div>
                                                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">
                                                    Size: ${item.size} | Color: ${item.color} | Qty: ${item.quantity}
                                                </div>
                                                <div style="font-weight: 600; margin-top: 0.3rem;">$${item.price}</div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>

                                <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 2px solid var(--border);">
                                    <span style="font-weight: 600;">Total</span>
                                    <span style="font-size: 1.3rem; font-weight: 600; color: var(--accent);">$${order.total.toFixed(2)}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        `;
    },

    checkout() {
        if (state.cart.length === 0) {
            app.router.navigate('/shop');
            return;
        }

        app.router.navigate('/checkout/shipping');
    },

    checkoutShipping() {
        if (state.cart.length === 0) {
            app.router.navigate('/shop');
            return;
        }

        this.container.innerHTML = `
            <div class="checkout-container fade-in">
                <div class="checkout-steps">
                    <div class="checkout-step active">
                        <div class="step-number">1</div>
                        <div>Shipping</div>
                    </div>
                    <div class="checkout-step">
                        <div class="step-number">2</div>
                        <div>Payment</div>
                    </div>
                    <div class="checkout-step">
                        <div class="step-number">3</div>
                        <div>Confirmation</div>
                    </div>
                </div>

                <div class="checkout-content">
                    <h2 style="margin-bottom: 2rem;">Shipping Information</h2>
                    
                    <form onsubmit="event.preventDefault(); document.getElementById('shipping-form').dispatchEvent(new Event('submit-form'));" 
                          id="shipping-form">
                        <div class="input-group">
                            <label>Full Name *</label>
                            <input type="text" class="input-field" id="ship-name" required>
                        </div>
                        
                        <div class="input-group">
                            <label>Email Address *</label>
                            <input type="email" class="input-field" id="ship-email" required>
                        </div>
                        
                        <div class="input-group">
                            <label>Phone Number *</label>
                            <input type="tel" class="input-field" id="ship-phone" required>
                        </div>
                        
                        <div class="input-group">
                            <label>Address *</label>
                            <input type="text" class="input-field" id="ship-address" required>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="input-group">
                                <label>City *</label>
                                <input type="text" class="input-field" id="ship-city" required>
                            </div>
                            
                            <div class="input-group">
                                <label>Postal Code *</label>
                                <input type="text" class="input-field" id="ship-postal" required>
                            </div>
                        </div>
                        
                        <div class="order-summary">
                            <h3 style="margin-bottom: 1.5rem;">Order Summary</h3>
                            ${state.cart.map(item => `
                                <div class="summary-row">
                                    <span>${item.name} (${item.size}, ${item.color}) x${item.quantity}</span>
                                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            `).join('')}
                            <div class="summary-row total">
                                <span>Total</span>
                                <span>$${cart.getTotal().toFixed(2)}</span>
                            </div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 2rem;">
                            Continue to Payment
                        </button>
                    </form>
                </div>
            </div>
        `;

        document.getElementById('shipping-form').addEventListener('submit-form', () => {
            const shippingInfo = {
                name: document.getElementById('ship-name').value,
                email: document.getElementById('ship-email').value,
                phone: document.getElementById('ship-phone').value,
                address: document.getElementById('ship-address').value,
                city: document.getElementById('ship-city').value,
                postal: document.getElementById('ship-postal').value
            };
            
            sessionStorage.setItem('checkout_shipping', JSON.stringify(shippingInfo));
            app.router.navigate('/checkout/payment');
        });
    },

    checkoutPayment() {
        const shippingInfo = JSON.parse(sessionStorage.getItem('checkout_shipping'));
        if (!shippingInfo) {
            app.router.navigate('/checkout/shipping');
            return;
        }

        let selectedPayment = 'card';

        window.selectPaymentMethod = (method) => {
            selectedPayment = method;
            document.querySelectorAll('.payment-method').forEach(el => {
                el.classList.remove('selected');
            });
            document.getElementById(`payment-${method}`).classList.add('selected');
        };

        this.container.innerHTML = `
            <div class="checkout-container fade-in">
                <div class="checkout-steps">
                    <div class="checkout-step completed">
                        <div class="step-number">✓</div>
                        <div>Shipping</div>
                    </div>
                    <div class="checkout-step active">
                        <div class="step-number">2</div>
                        <div>Payment</div>
                    </div>
                    <div class="checkout-step">
                        <div class="step-number">3</div>
                        <div>Confirmation</div>
                    </div>
                </div>

                <div class="checkout-content">
                    <h2 style="margin-bottom: 2rem;">Payment Method</h2>
                    
                    <div class="payment-methods">
                        <div class="payment-method selected" id="payment-card" onclick="selectPaymentMethod('card')">
                            <i class="ph ph-credit-card"></i>
                            <div>Credit Card</div>
                        </div>
                        <div class="payment-method" id="payment-paypal" onclick="selectPaymentMethod('paypal')">
                            <i class="ph ph-currency-circle-dollar"></i>
                            <div>PayPal</div>
                        </div>
                        <div class="payment-method" id="payment-cod" onclick="selectPaymentMethod('cod')">
                            <i class="ph ph-money"></i>
                            <div>Cash on Delivery</div>
                        </div>
                    </div>

                    <div class="order-summary">
                        <h3 style="margin-bottom: 1.5rem;">Order Summary</h3>
                        ${state.cart.map(item => `
                            <div class="summary-row">
                                <span>${item.name} x${item.quantity}</span>
                                <span>$${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                        <div class="summary-row">
                            <span>Shipping</span>
                            <span>FREE</span>
                        </div>
                        <div class="summary-row total">
                            <span>Total</span>
                            <span>$${cart.getTotal().toFixed(2)}</span>
                        </div>
                    </div>

                    <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                        <button class="btn btn-outline" style="flex: 1;" onclick="app.router.navigate('/checkout/shipping')">
                            Back
                        </button>
                        <button class="btn btn-primary" style="flex: 2;" onclick="
                            const shipping = JSON.parse(sessionStorage.getItem('checkout_shipping'));
                            const order = app.orders.create(shipping, '${selectedPayment}');
                            sessionStorage.removeItem('checkout_shipping');
                            app.router.navigate('/checkout/confirmation', order.id);
                        ">
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    checkoutConfirmation(orderId) {
        const order = state.orders.find(o => o.id === orderId);
        if (!order) {
            app.router.navigate('/');
            return;
        }

        this.container.innerHTML = `
            <div class="checkout-container fade-in">
                <div class="checkout-steps">
                    <div class="checkout-step completed">
                        <div class="step-number">✓</div>
                        <div>Shipping</div>
                    </div>
                    <div class="checkout-step completed">
                        <div class="step-number">✓</div>
                        <div>Payment</div>
                    </div>
                    <div class="checkout-step completed">
                        <div class="step-number">✓</div>
                        <div>Confirmation</div>
                    </div>
                </div>

                <div class="order-confirmation">
                    <i class="ph ph-check-circle"></i>
                    <h1 style="margin-bottom: 1rem;">Order Confirmed!</h1>
                    <p style="color: var(--text-muted); font-size: 1.1rem; max-width: 500px; margin: 0 auto 2rem;">
                        Thank you for your purchase. We've sent a confirmation email to ${order.shipping.email}.
                    </p>
                    <div class="order-number">Order Number: ${order.id}</div>
                    
                    <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 3rem;">
                        <button class="btn btn-outline" onclick="app.router.navigate('/orders')">
                            View Orders
                        </button>
                        <button class="btn btn-primary" onclick="app.router.navigate('/')">
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
};

/* ============================================================================
   MAIN APPLICATION OBJECT
   ============================================================================ */
const app = {
    state,
    cart,
    wishlist,
    filters,
    search,
    auth,
    orders,
    reviews,
    router,
    ui,
    views,

    init() {
        state.init();
        router.init();
        cart.updateUI();
        wishlist.updateUI();
        ui.updateHeader(); // Initialize header based on current user
    }
};

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});