document.addEventListener('DOMContentLoaded', () => {
    const allProducts = [
        ["green", "01", "Zinc+Magnesium", "Healthy Bones", "./images/1.png"],
        ["berry", "02", "Cough Relief", "Cough mixture 20mg", "./images/2.png"],
        ["orange", "03", "Curcumin", "100 mg", "./images/3.png"],
        ["strawberry", "04", "Vitamin D3", "1000 IU For Bone Strength", "./images/4.png"],
        ["mango", "05", "Diabetic Wellness", "Anthocyanine 100mg", "./images/5.png"],
        ["banana", "06", "Green Tea", "100mg, Mouth Dissolving Strip", "./images/6.png"],
        ["watermelon", "08", "Melatonin", "5 mg Healthy Sleep Cycle", "./images/8.png"],
        ["chocolate", "09", "Gut Health", "100mg Prevent Gas & Acidity.", "./images/9.png"]
    ];

    const productsPerPage = 4;
    let currentPage = 0;
    const totalPages = Math.ceil(allProducts.length / productsPerPage);

    const productColumnsContainer = document.getElementById('product-columns-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const cartItemCountSpan = document.getElementById('cart-item-count');
    const cartIcon = document.querySelector('.cart-icon'); // Select the cart icon element

    // --- CART FUNCTIONS START ---
    // Cart functions
function getCart() {
    const cart = localStorage.getItem('vitalfoodsCart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('vitalfoodsCart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product, quantity = 1) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.cartQuantity += quantity;
    } else {
        cart.push({ ...product, cartQuantity: quantity });
    }
    
    saveCart(cart);
    showToast(`${product.name} added to cart!`, 'success');
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.cartQuantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        if (totalItems > 0) {
            cartCountElement.classList.add('visible');
        } else {
            cartCountElement.classList.remove('visible');
        }
    }
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Create product card
function createProductCard(productData) {
    const [id, num, name, desc, img] = productData;
    const details = productDetails[id] || {};
    
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${img}" alt="${name}">
        </div>
        <div class="product-content">
            <div class="product-header">
                <div class="product-info">
                    <h3>${name}</h3>
                    <p>${desc}</p>
                </div>
                <div class="product-price" data-price="80">$80</div>
            </div>
            
            <div class="duration-selector">
                <label>Duration:</label>
                <div class="duration-options">
                    <button class="duration-btn" data-price="50" data-months="1">1M</button>
                    <button class="duration-btn active" data-price="80" data-months="3">3M</button>
                    <button class="duration-btn" data-price="120" data-months="6">6M</button>
                </div>
            </div>
            
            <div class="quantity-selector">
                <label>Quantity:</label>
                <div class="quantity-controls">
                    <button class="quantity-btn decrease">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </button>
                    <span class="quantity-display">1</span>
                    <button class="quantity-btn increase">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <button class="add-to-cart-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                Add to Cart
            </button>
        </div>
    `;
    
    // Add event listeners
    const durationBtns = card.querySelectorAll('.duration-btn');
    const priceDisplay = card.querySelector('.product-price');
    const quantityDisplay = card.querySelector('.quantity-display');
    const decreaseBtn = card.querySelector('.decrease');
    const increaseBtn = card.querySelector('.increase');
    const addToCartBtn = card.querySelector('.add-to-cart-btn');
    
    let currentQuantity = 1;
    let currentPrice = 80;
    let currentMonths = 3;
    
    // Duration selection
    durationBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            durationBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPrice = parseInt(btn.dataset.price);
            currentMonths = parseInt(btn.dataset.months);
            priceDisplay.textContent = `$${currentPrice}`;
        });
    });
    
    // Quantity controls
    decreaseBtn.addEventListener('click', () => {
        if (currentQuantity > 1) {
            currentQuantity--;
            quantityDisplay.textContent = currentQuantity;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        currentQuantity++;
        quantityDisplay.textContent = currentQuantity;
    });
    
    // Add to cart
    addToCartBtn.addEventListener('click', () => {
        const product = {
            id,
            num,
            name,
            description: desc,
            image: img,
            price: currentPrice,
            quantity: currentMonths,
            benefits: details.benefits || [],
            dosage: details.dosage || '',
            detailedDescription: details.description || ''
        };
        
        addToCart(product, currentQuantity);
    });
    
    return card;
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Load featured products on home page
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        allProducts.forEach((product, index) => {
            const card = createProductCard(product);
            card.style.animationDelay = `${index * 0.1}s`;
            productsGrid.appendChild(card);
        });
    }
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all animation elements
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
});
    // --- CART FUNCTIONS END ---

    // --- NEW ANIMATION FUNCTION ---
    function animateToCart(imageElement) {
        if (!imageElement || !cartIcon) return;

        const imgClone = imageElement.cloneNode(true);
        const rect = imageElement.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();

        imgClone.classList.add('flying-product');
        imgClone.style.width = `${rect.width}px`;
        imgClone.style.height = `${rect.height}px`;
        imgClone.style.left = `${rect.left}px`;
        imgClone.style.top = `${rect.top}px`;

        document.body.appendChild(imgClone);

        imgClone.style.left = `${cartRect.left}px`;
        imgClone.style.top = `${cartRect.top}px`;
        imgClone.style.width = '20px';
        imgClone.style.height = '20px';
        imgClone.style.opacity = '0.5';

        // Clean up the clone after the animation is complete
        imgClone.addEventListener('transitionend', () => {
            imgClone.remove();
            cartIcon.classList.add('bounce');
            setTimeout(() => {
                cartIcon.classList.remove('bounce');
            }, 500);
        });
    }
    

    function createProductColumn(productData) {
        const [id, num, name, desc, img] = productData;
        const col = document.createElement('div');
        col.className = `product-column flex justify-center items-center relative ${id}`;
        col.id = `product-column-${id}`;

        col.innerHTML = `
            <img class="product-column-image" src="${img}" alt="${name}"/>
            <div class="product-content-wrapper w-full flex flex-col items-start justify-start z-20 pt-6">
                <div class="product-text-group">
                    <h2 class="product-column-name">${name}</h2>
                    <p class="product-column-description">${desc}</p>
                    <button class="view-more-small-button-column mt-4">View More</button>
                    <ul class="detailed-description"></ul>
                    <button class="add-to-cart-btn mt-4 hidden">Add to Cart</button>
                </div>
            </div>
            <div class="price-display hidden-with-animation">$50</div>
            <button class="shrink-button">Back</button>
            <div class="dosages-container">
                <h3 class="font-semibold mb-2">Dosage:</h3>
                <ul class="dosage-list"></ul>
            </div>
            <div class="advantages-container">
                <h3 class="font-semibold mb-2">Benefits:</h3>
                <ul class="advantages-list"></ul>
            </div>
            <span class="product-column-bg-name">${name.toUpperCase()}</span>
        `;

        const vmb = col.querySelector('.view-more-small-button-column');
        const sb = col.querySelector('.shrink-button');
        const priceDisp = col.querySelector('.price-display');
        const detailedDescriptionElement = col.querySelector('.detailed-description');
        const atc = col.querySelector('.add-to-cart-btn');
        const dosagesContainer = col.querySelector('.dosages-container');
        const advantagesContainer = col.querySelector('.advantages-container');
        const advantagesList = col.querySelector('.advantages-list');
        const dosageListElement = col.querySelector('.dosage-list');
        const productImg = col.querySelector('.product-column-image');

        // --- Add to Cart ---
        atc.addEventListener('click', (event) => {
            const productToAdd = {
                id: productData[0],
                num: productData[1],
                name: productData[2],
                description: productData[3],
                image: productData[4],
                price: 50, // Fixed price for 1M
                quantity: 1 // Fixed quantity
            };

            // Call the animation function
            animateToCart(productImg);

            addToCart(productToAdd);
            // alert(`${productToAdd.name} added to cart!`); // You can remove this alert for a smoother UX
        });

        // --- Expand (View More) ---
        vmb.addEventListener('click', () => {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';

            document.querySelectorAll('.product-column').forEach(other => {
                other.classList.add('no-hover');
                if (other !== col) {
                    other.classList.remove('expanded', 'stay-hover');
                    other.classList.add('shrunk');
                } else {
                    other.classList.remove('hidden-column', 'shrunk');
                    other.classList.add('expanded', 'stay-hover');
                    vmb.classList.add('hidden');
                    col.querySelector('.product-column-bg-name').style.opacity = '1';

                    setTimeout(() => {
                        const template = document.getElementById(`desc-${id}`);
                        const rawHtml = template ? template.innerHTML.trim() : 'No description.';
                        const descriptionPoints = rawHtml.replace(/<br\s*\/?>/g, '').split('.').map(point => point.trim()).filter(point => point.length > 0);
                        detailedDescriptionElement.innerHTML = descriptionPoints.map(point => `<li>${point}.</li>`).join('');
                        detailedDescriptionElement.classList.add('show', 'fade-in');

                        setTimeout(() => {
                            const dosageTemplate = document.getElementById(`dos-${id}`);
                            const dosageTextRaw = dosageTemplate ? dosageTemplate.innerHTML.trim() : '';
                            const dosages = dosageTextRaw.split(';').filter(d => d.trim() !== '');
                            dosagesContainer.classList.add('show-benefits', 'fade-in');
                            dosageListElement.innerHTML = dosages.map(d => `<li>${d.trim()}</li>`).join('');
                        }, 1000);

                        setTimeout(() => {
                            const advantageTemplate = document.getElementById(`adv-${id}`);
                            const advantagesTextRaw = advantageTemplate ? advantageTemplate.innerHTML.trim() : '';
                            const advantages = advantagesTextRaw.split(';').filter(a => a.trim() !== '');
                            advantagesContainer.classList.add('show-benefits', 'fade-in');
                            advantagesList.innerHTML = advantages.map(a => `<li>${a.trim()}</li>`).join('');

                            priceDisp.classList.remove('hidden-with-animation');
                            priceDisp.classList.add('visible-with-animation');
                            atc.classList.remove('hidden');
                            atc.classList.add('show-btn');
                        }, 2000);
                    }, 1000);
                }
            });
        });

        // --- Shrink Button ---
        sb.addEventListener('click', () => {
            document.querySelectorAll('.product-column').forEach(c => {
                c.classList.remove('hidden-column', 'expanded', 'shrunk', 'no-hover', 'stay-hover');
                c.querySelector('.detailed-description').innerHTML = '';
                c.querySelector('.detailed-description').classList.remove('fade-in');
                c.querySelector('.view-more-small-button-column').classList.remove('hidden');
                c.querySelector('.add-to-cart-btn').classList.add('hidden');
                c.querySelector('.price-display').textContent = '$50';
                c.querySelector('.advantages-container').classList.remove('show-benefits', 'fade-in');
                c.querySelector('.advantages-list').innerHTML = '';
                c.querySelector('.dosages-container').classList.remove('show-benefits', 'fade-in');
                c.querySelector('.dosage-list').innerHTML = '';
                c.querySelector('.product-column-bg-name').style.opacity = '0';
                c.querySelector('.price-display').classList.remove('visible-with-animation');
                c.querySelector('.price-display').classList.add('hidden-with-animation');
            });
            prevBtn.style.display = 'block';
            nextBtn.style.display = 'block';
        });

        return col;
    }

    function renderProducts() {
        productColumnsContainer.style.opacity = '0';
        setTimeout(() => {
            productColumnsContainer.innerHTML = '';
            const start = currentPage * productsPerPage;
            const end = start + productsPerPage;
            const productsToShow = allProducts.slice(start, end);

            productsToShow.forEach(product => {
                productColumnsContainer.appendChild(createProductColumn(product));
            });

            updateNavigationButtons();
            productColumnsContainer.style.opacity = '1';
        }, 100);
    }

    function updateNavigationButtons() {
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === totalPages - 1;
    }

    prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            renderProducts();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages - 1) {
            currentPage++;
            renderProducts();
        }
    });

    // Initial calls
    renderProducts();
    updateCartCount();
});