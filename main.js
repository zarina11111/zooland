/* ==========================================================================
   ZooLand E-Commerce Application Logic (main.js)
   Handles: Products DB, Cart, Wishlist, Search, Catalog Filters, Modals,
   Countdown Timer, FAQ Accordion, and Form Submissions.
   ========================================================================== */

(function () {
    'use strict';

    // ======================================================================
    // 1. Product Catalog Database (Food, Toys, Furniture, Hygiene)
    // ======================================================================
    const PRODUCTS_DB = [
        {
            id: 101,
            title: "Royal Canin Medium Adult Quruq Korm (4 kg)",
            category: "food",
            pet: "dog",
            brand: "Royal Canin",
            price: 385000,
            oldPrice: 430000,
            rating: 4.9,
            reviews: 124,
            badge: "hit",
            inStock: true,
            image: "https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-46380/1784629820924_Woman-storing-dry-dog-kibble-in-airtight-container.jpeg",
            description: "O'rta zotli (11-25 kg) katta yoshli itlar uchun muvozanatlashtirilgan ozuqa. Omega-3 va Omega-6 yog' kislotalari junni yaltiroq qiladi."
        },
        {
            id: 102,
            title: "Purina Pro Plan Sterilised Lososli Korm (3 kg)",
            category: "food",
            pet: "cat",
            brand: "Purina Pro Plan",
            price: 340000,
            oldPrice: null,
            rating: 4.8,
            reviews: 98,
            badge: "new",
            inStock: true,
            image: "https://www.eastvalleyanimal.com/wp-content/smush-webp/2026/08/ayla-verschueren-Qvbr5Uxgz_Q-unsplash-1080x675.jpg.webp",
            description: "Sterilizatsiya qilingan mushuklar uchun vazn nazorati va siydik yo'llari salomatligini qo'llab-quvvatlovchi yuqori oqsilli korm."
        },
        {
            id: 103,
            title: "Trixie Patli Koptok Interaktiv Mushuk O'yinchog'i (2 dona)",
            category: "toys",
            pet: "cat",
            brand: "Trixie",
            price: 68000,
            oldPrice: 85000,
            rating: 4.7,
            reviews: 64,
            badge: "sale",
            inStock: true,
            image: "https://www.murdochs.com/globalassets/main-st-10055224-main.jpg",
            description: "Tabiiy patlar va yengil matodan tayyorlangan koptoklar mushukning ovchilik instinktini uyg'otadi va uyda faol harakatlanishga undaydi."
        },
        {
            id: 104,
            title: "KONG Aylanuvchi Patli Va Koptokli Interaktiv O'yinchoq",
            category: "toys",
            pet: "cat",
            brand: "Kong",
            price: 165000,
            oldPrice: 195000,
            rating: 4.9,
            reviews: 82,
            badge: "hit",
            inStock: true,
            image: "https://image.made-in-china.com/2f0j00qtkZTVoDEFcN/Interactive-Shaped-Cat-Toy-Smart-Automatic-Rolling-Ball-with-Feather-Pet-Toy-Boredom-Colorful-Kitten-Cat-Play-Toy.jpg",
            description: "Tezlashuvchi va aylanuvchi mexanizmga ega mustahkam o'yinchoq. Bir yoki bir nechta mushuk uchun zerikishni bartaraf etadi."
        },
        {
            id: 105,
            title: "Ferplast Yumshoq Ortopedik Divan-Yotoq (L o'lcham)",
            category: "furniture",
            pet: "dog",
            brand: "Ferplast",
            price: 690000,
            oldPrice: 890000,
            rating: 4.9,
            reviews: 57,
            badge: "sale",
            inStock: true,
            image: "https://image.made-in-china.com/365f3j00YzZBgHNyrGbw/Pet-Sofa-Washable-Large-Memory-Foam-Revuera-Pet-Calming-Sofa-with-Non-Slip-Bottom-Dog-Sofa-Couch-Bed-for-Large-Small-Dogs-Cats.webp",
            description: "Yechib yuviladigan yumshoq matoli, sirpanmaydigan taglikka ega qulay divan. Bo'g'imlarga zo'riqish bermaydigan yumshoq to'ldiruvchi bilan."
        },
        {
            id: 106,
            title: "Trixie Plush Yumshoq Yostiqli Mushuk Mebeli",
            category: "furniture",
            pet: "cat",
            brand: "Trixie",
            price: 420000,
            oldPrice: 520000,
            rating: 4.8,
            reviews: 45,
            badge: "sale",
            inStock: true,
            image: "https://ouchcart.com/cdn/shop/files/82cdb1ef-f35f-4be0-adea-694393d8046c.png?v=1788121304&width=1254",
            description: "Issiq plyush matodan tikilgan, alohida yostiqchali miniatyura divan. Mushuklar uchun tinch va issiq uyqu burchagi."
        },
        {
            id: 107,
            title: "2-in-1 Silikon Cho'miltirish Va Shampunli Massaj Cho'tkasi",
            category: "hygiene",
            pet: "dog",
            brand: "Trixie",
            price: 79000,
            oldPrice: 98000,
            rating: 4.8,
            reviews: 91,
            badge: "hit",
            inStock: true,
            image: "https://i5.walmartimages.com/asr/8201674f-a959-4fda-90b7-c07c80f434a0.77e579ced1c0348a159d07c664d98bd4.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
            description: "Ichiga shampun quyiladigan yumshoq silikon cho'tka cho'miltirish jarayonini tezlashtiradi va terini muloyim massaj qiladi."
        },
        {
            id: 108,
            title: "Ferplast Cho'miltirish Ko'pikli Massaj Cho'tkasi (Yashil)",
            category: "hygiene",
            pet: "cat",
            brand: "Ferplast",
            price: 74000,
            oldPrice: null,
            rating: 4.7,
            reviews: 52,
            badge: "new",
            inStock: true,
            image: "https://i5.walmartimages.com/seo/Pet-Brush-2-in-1-Bath-Massage-Brush-Shampoo-Dispenser-Dog-Grooming-Silicone-Shower-Brush-for-Cat-Pet-Green_c48cb23e-afe0-4dd6-aac4-2398bc2d8d0b.be93919fd4b5057e7fd8f436bf919cf9.jpeg",
            description: "Kalta va o'rta uzunlikdagi junni cho'miltirish paytida yumshoq tozalovchi, qo'lga qulay ergonomik gigiyena vositasi."
        },
        {
            id: 109,
            title: "Ovqatlanish Tezligini Kamaytiruvchi Metall Idish (Slow Feeder)",
            category: "food",
            pet: "dog",
            brand: "Purina Pro Plan",
            price: 125000,
            oldPrice: 150000,
            rating: 4.8,
            reviews: 73,
            badge: "sale",
            inStock: true,
            image: "https://pawspik.com/cdn/shop/files/Slide_16_9_-_173.png?v=1769201789&width=2000",
            description: "Kormni shoshilib yutishning oldini oladi, hazm qilishni yaxshilaydi va hayvonni o'yin orqali ovqatlanishga o'rgatadi."
        },
        {
            id: 110,
            title: "Zanglamaydigan Po'latdan Ishlangan Sirpanmaydigan Korm Idishi",
            category: "food",
            pet: "cat",
            brand: "Royal Canin",
            price: 92000,
            oldPrice: null,
            rating: 4.7,
            reviews: 41,
            badge: "new",
            inStock: true,
            image: "https://www.wonderchef.com/cdn/shop/files/1_96f9cc16-a2ad-4532-9733-015f766fa53f.jpg?v=1767698137",
            description: "Gigiyenik zanglamaydigan po'lat va rezina halqali taglik. Korm va suv idishining polda surilib ketishiga yo'l qo'ymaydi."
        },
        {
            id: 111,
            title: "KONG Kapalakli Va Koptokli Avtomatik Mushuk O'yinchog'i",
            category: "toys",
            pet: "cat",
            brand: "Kong",
            price: 189000,
            oldPrice: 220000,
            rating: 4.9,
            reviews: 88,
            badge: "hit",
            inStock: true,
            image: "https://media.diy.com/is/image/KingfisherDigital/4-in-1-rechargeable-interactive-cat-toy-with-automatic-laser-pointer-feather-wand-rolling-balls-and-led-cat-ears~0694162742276_04c_MP?$MOB_PREV$&$width=600&$height=600",
            description: "Aylanuvchi kapalak elementlari va pastki trekda yuruvchi koptoklar bilan jihozlangan interaktiv o'yin majmuasi."
        },
        {
            id: 112,
            title: "Ferplast Yumshoq Matoli Kichik It Va Mushuk Divani",
            category: "furniture",
            pet: "dog",
            brand: "Ferplast",
            price: 540000,
            oldPrice: 640000,
            rating: 4.8,
            reviews: 36,
            badge: "sale",
            inStock: true,
            image: "https://ak1.ostkcdn.com/images/products/is/images/direct/8627d61bcf8ef6a4ca7b29e7ac7ee9d2d1642b50/37%22Pet-Sofa-Pet-Bed-Dog-Sofa-Cat-Bed-With-Cushion.jpg?impolicy=medium",
            description: "Kichik zotli itlar va mushuklar uchun ixcham, yon tomonlari baland yumshoq divan. Uy interyeriga ham mos tushadi."
        }
    ];

    const FREE_SHIPPING_THRESHOLD = 300000;
    const PROMO_CODE_VALID = "ZOO15";
    const PROMO_DISCOUNT_RATE = 0.15;

    // ======================================================================
    // 2. Persistent State (localStorage)
    // ======================================================================
    let state = {
        cart: JSON.parse(localStorage.getItem("zooland_cart")) || [],
        wishlist: JSON.parse(localStorage.getItem("zooland_wishlist")) || [],
        promoApplied: JSON.parse(localStorage.getItem("zooland_promo")) || false,
        catalogFilters: {
            category: "all",
            pets: [],
            brands: [],
            minPrice: null,
            maxPrice: null,
            maxRange: 1500000,
            onlySale: false,
            inStock: true,
            searchQuery: "",
            sortBy: "popular",
            viewMode: "grid",
            currentPage: 1,
            perPage: 6
        }
    };

    function saveState() {
        localStorage.setItem("zooland_cart", JSON.stringify(state.cart));
        localStorage.setItem("zooland_wishlist", JSON.stringify(state.wishlist));
        localStorage.setItem("zooland_promo", JSON.stringify(state.promoApplied));
    }

    // ======================================================================
    // 3. Formatting & Helper Utilities
    // ======================================================================
    function formatPrice(amount) {
        return Number(amount || 0).toLocaleString("ru-RU").replace(/,/g, " ") + " so'm";
    }

    function getCategoryLabel(cat) {
        const map = {
            food: "Korm va ozuqa",
            toys: "O'yinchoq",
            furniture: "Mebel va yotoq",
            hygiene: "Gigiyena"
        };
        return map[cat] || "Mahsulot";
    }

    function getPetLabel(pet) {
        const map = {
            dog: "Itlar uchun",
            cat: "Mushuklar uchun",
            bird: "Qushlar uchun",
            rodent: "Kemiruvchilar",
            fish: "Baliqlar uchun"
        };
        return map[pet] || "Universal";
    }

    function showToast(message, type = "info") {
        const container = document.getElementById("toastContainer");
        if (!container) return;

        const toast = document.createElement("div");
        toast.className = `toast-msg ${type === "success" ? "success" : ""}`;
        const icon = type === "success" ? "fa-circle-check" : "fa-paw";
        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(24px)";
            toast.style.transition = "all 0.25s ease";
            setTimeout(() => toast.remove(), 260);
        }, 2800);
    }

    // ======================================================================
    // 4. Product Card & Quick View Renderer
    // ======================================================================
    function createProductCardHTML(product) {
        const isWishlisted = state.wishlist.includes(product.id);
        let badgeHTML = "";
        if (product.badge === "sale" && product.oldPrice) {
            const pct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
            badgeHTML = `<span class="p-badge sale">-${pct}%</span>`;
        } else if (product.badge === "new") {
            badgeHTML = `<span class="p-badge new">Yangi</span>`;
        } else if (product.badge === "hit") {
            badgeHTML = `<span class="p-badge hit">Xit</span>`;
        }

        const oldPriceHTML = product.oldPrice
            ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>`
            : "";

        return `
            <article class="product-card" data-id="${product.id}">
                <div class="product-img-wrap">
                    <div class="product-badges">${badgeHTML}</div>
                    <div class="product-float-actions">
                        <button type="button" class="icon-circle-btn wishlist-toggle ${isWishlisted ? "active" : ""}" data-id="${product.id}" title="Sevimlilarga qo'shish">
                            <i class="${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
                        </button>
                        <button type="button" class="icon-circle-btn quick-view-trigger" data-id="${product.id}" title="Tezkor ko'rish">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                    </div>
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-body">
                    <div class="product-meta-top">
                        <span class="product-brand">${product.brand} • ${getPetLabel(product.pet)}</span>
                        <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating}</span>
                    </div>
                    <h3 class="product-title quick-view-trigger" data-id="${product.id}">${product.title}</h3>
                    <p class="product-desc-short">${product.description}</p>
                    <div class="product-footer">
                        <div class="price-block">
                            ${oldPriceHTML}
                            <span class="current-price">${formatPrice(product.price)}</span>
                        </div>
                        <button type="button" class="add-to-cart-btn" data-id="${product.id}">
                            <i class="fa-solid fa-cart-plus"></i>
                            <span>Savatchaga</span>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function openQuickView(productId) {
        const product = PRODUCTS_DB.find(p => p.id === Number(productId));
        const modal = document.getElementById("quickViewModal");
        const content = document.getElementById("quickViewContent");
        if (!product || !modal || !content) return;

        const isWishlisted = state.wishlist.includes(product.id);
        content.innerHTML = `
            <div class="quick-view-grid">
                <div class="qv-img">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="qv-details">
                    <span class="section-tag">${getCategoryLabel(product.category)} • ${getPetLabel(product.pet)}</span>
                    <h2>${product.title}</h2>
                    <div class="product-meta-top" style="justify-content: flex-start; gap: 16px;">
                        <span class="product-brand">Brend: ${product.brand}</span>
                        <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating} (${product.reviews} sharh)</span>
                    </div>
                    <div class="qv-price">
                        ${formatPrice(product.price)}
                        ${product.oldPrice ? `<span class="old-price" style="margin-left: 10px; font-size: 1rem;">${formatPrice(product.oldPrice)}</span>` : ""}
                    </div>
                    <p style="font-size: 0.92rem; color: var(--text-body); margin-bottom: 20px;">${product.description}</p>
                    <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                        <button type="button" class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                            <i class="fa-solid fa-basket-shopping"></i> Savatchaga qo'shish
                        </button>
                        <button type="button" class="btn btn-outline wishlist-toggle ${isWishlisted ? "active" : ""}" data-id="${product.id}">
                            <i class="${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i> Sevimlilar
                        </button>
                    </div>
                </div>
            </div>
        `;
        modal.classList.add("active");
    }

    // ======================================================================
    // 5. Cart & Wishlist Management
    // ======================================================================
    function addToCart(productId, qty = 1) {
        const product = PRODUCTS_DB.find(p => p.id === Number(productId));
        if (!product) return;

        const existing = state.cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty += qty;
        } else {
            state.cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                qty: qty
            });
        }
        saveState();
        updateCartUI();
        showToast(`"${product.title}" savatchaga qo'shildi`, "success");
    }

    function updateCartQty(productId, delta) {
        const item = state.cart.find(i => i.id === Number(productId));
        if (!item) return;

        item.qty += delta;
        if (item.qty <= 0) {
            state.cart = state.cart.filter(i => i.id !== Number(productId));
        }
        saveState();
        updateCartUI();
    }

    function removeFromCart(productId) {
        state.cart = state.cart.filter(i => i.id !== Number(productId));
        saveState();
        updateCartUI();
    }

    function toggleWishlist(productId) {
        const id = Number(productId);
        const product = PRODUCTS_DB.find(p => p.id === id);
        const idx = state.wishlist.indexOf(id);

        if (idx > -1) {
            state.wishlist.splice(idx, 1);
            showToast("Sevimlilardan olib tashlandi");
        } else {
            state.wishlist.push(id);
            showToast(`"${product ? product.title : "Mahsulot"}" sevimlilarga qo'shildi`, "success");
        }
        saveState();
        updateWishlistUI();
        renderAllProductGrids();
    }

    function calculateCartTotals() {
        const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const discount = state.promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
        const finalTotal = Math.max(0, subtotal - discount);
        const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
        return { subtotal, discount, finalTotal, totalCount };
    }

    function updateCartUI() {
        const { subtotal, discount, finalTotal, totalCount } = calculateCartTotals();

        const countEl = document.getElementById("cartCount");
        const headerTotalEl = document.getElementById("headerCartTotal");
        const subtotalEl = document.getElementById("cartSubtotal");
        const discountRowEl = document.getElementById("discountRow");
        const discountEl = document.getElementById("cartDiscount");
        const finalEl = document.getElementById("cartFinalTotal");
        const modalTotalEl = document.getElementById("modalCheckoutTotal");
        const container = document.getElementById("cartItemsContainer");

        if (countEl) countEl.textContent = totalCount;
        if (headerTotalEl) headerTotalEl.textContent = formatPrice(finalTotal);
        if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
        if (finalEl) finalEl.textContent = formatPrice(finalTotal);
        if (modalTotalEl) modalTotalEl.textContent = formatPrice(finalTotal);

        if (discountRowEl && discountEl) {
            if (state.promoApplied && discount > 0) {
                discountRowEl.style.display = "flex";
                discountEl.textContent = "-" + formatPrice(discount);
            } else {
                discountRowEl.style.display = "none";
            }
        }

        // Free shipping progress bar
        const shipText = document.getElementById("shippingProgressText");
        const shipFill = document.getElementById("shippingProgressFill");
        if (shipText && shipFill) {
            if (subtotal >= FREE_SHIPPING_THRESHOLD) {
                shipText.innerHTML = `<i class="fa-solid fa-check-circle text-orange"></i> Tabriklaymiz! Toshkent bo'ylab <strong>BEPUL yetkazib berish</strong> faol.`;
                shipFill.style.width = "100%";
            } else {
                const remain = FREE_SHIPPING_THRESHOLD - subtotal;
                const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
                shipText.innerHTML = `Bepul yetkazib berish uchun yana <strong>${formatPrice(remain)}</strong>lik xarid qiling`;
                shipFill.style.width = pct + "%";
            }
        }

        if (!container) return;
        if (state.cart.length === 0) {
            container.innerHTML = `
                <div class="drawer-empty">
                    <i class="fa-solid fa-basket-shopping"></i>
                    <h4>Savatchangiz hozircha bo'sh</h4>
                    <p>Katalogdan o'zingizga yoqqan ozuqa, o'yinchoq yoki mebelni tanlang.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = state.cart.map(item => `
            <div class="cart-item-row">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn cart-qty-minus" data-id="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn cart-qty-plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button type="button" class="remove-item-btn cart-remove-btn" data-id="${item.id}" title="O'chirish">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join("");
    }

    function updateWishlistUI() {
        const badge = document.getElementById("wishlistCount");
        const container = document.getElementById("wishlistItemsContainer");
        if (badge) badge.textContent = state.wishlist.length;
        if (!container) return;

        const items = PRODUCTS_DB.filter(p => state.wishlist.includes(p.id));
        if (items.length === 0) {
            container.innerHTML = `
                <div class="drawer-empty">
                    <i class="fa-regular fa-heart"></i>
                    <h4>Sevimlilar ro'yxati bo'sh</h4>
                    <p>Yoqtirgan mahsulotlaringizdagi yurakcha tugmasini bosing.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = items.map(item => `
            <div class="cart-item-row">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <button type="button" class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}">
                        Savatchaga o'tkazish
                    </button>
                </div>
                <button type="button" class="remove-item-btn wishlist-toggle" data-id="${item.id}" title="O'chirish">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        `).join("");
    }

    // ======================================================================
    // 6. Home Page Featured Products & Tabs (index.html)
    // ======================================================================
    function initHomePage() {
        const grid = document.getElementById("homeFeaturedGrid");
        const tabs = document.querySelectorAll("#homeProductTabs .tab-btn");
        if (!grid) return;

        let activeFilter = "all";

        function renderHomeGrid() {
            const filtered = activeFilter === "all"
                ? PRODUCTS_DB.slice(0, 8)
                : PRODUCTS_DB.filter(p => p.category === activeFilter);
            grid.innerHTML = filtered.map(createProductCardHTML).join("");
        }

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");
                activeFilter = tab.dataset.filter;
                renderHomeGrid();
            });
        });

        renderHomeGrid();
        initCountdownTimer();
    }

    function initCountdownTimer() {
        const daysEl = document.getElementById("cd-days");
        const hoursEl = document.getElementById("cd-hours");
        const minsEl = document.getElementById("cd-mins");
        const secsEl = document.getElementById("cd-secs");
        if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

        let totalSeconds = 2 * 86400 + 14 * 3600 + 45 * 60 + 30;

        setInterval(() => {
            if (totalSeconds > 0) totalSeconds--;
            const d = Math.floor(totalSeconds / 86400);
            const h = Math.floor((totalSeconds % 86400) / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;

            daysEl.textContent = String(d).padStart(2, "0");
            hoursEl.textContent = String(h).padStart(2, "0");
            minsEl.textContent = String(m).padStart(2, "0");
            secsEl.textContent = String(s).padStart(2, "0");
        }, 1000);
    }

    // ======================================================================
    // 7. Catalog Page Filtering, Sorting & Pagination (items.html)
    // ======================================================================
    function initCatalogPage() {
        const grid = document.getElementById("catalogProductsGrid");
        if (!grid) return;

        // Read URL query params
        const params = new URLSearchParams(window.location.search);
        const urlCat = params.get("category");
        const urlPet = params.get("pet");
        const urlFilter = params.get("filter");
        const urlQuery = params.get("q");

        if (urlCat) state.catalogFilters.category = urlCat;
        if (urlPet) state.catalogFilters.pets = [urlPet];
        if (urlFilter === "sale") state.catalogFilters.onlySale = true;
        if (urlQuery) state.catalogFilters.searchQuery = urlQuery;

        syncFilterInputsFromState();

        // Category radios
        document.querySelectorAll('input[name="catFilter"]').forEach(radio => {
            radio.addEventListener("change", e => {
                state.catalogFilters.category = e.target.value;
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        });

        // Pet checkboxes
        document.querySelectorAll('input[name="petFilter"]').forEach(cb => {
            cb.addEventListener("change", () => {
                state.catalogFilters.pets = Array.from(document.querySelectorAll('input[name="petFilter"]:checked')).map(i => i.value);
                state.catalogFilters.currentPage = 1;
                syncQuickPetPills();
                renderCatalog();
            });
        });

        // Quick pet pills
        document.querySelectorAll("#quickPetPills .pill-filter").forEach(pill => {
            pill.addEventListener("click", () => {
                const pet = pill.dataset.pet;
                if (pet === "all") {
                    state.catalogFilters.pets = [];
                } else {
                    state.catalogFilters.pets = [pet];
                }
                state.catalogFilters.currentPage = 1;
                syncFilterInputsFromState();
                renderCatalog();
            });
        });

        // Brand checkboxes
        document.querySelectorAll('input[name="brandFilter"]').forEach(cb => {
            cb.addEventListener("change", () => {
                state.catalogFilters.brands = Array.from(document.querySelectorAll('input[name="brandFilter"]:checked')).map(i => i.value);
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        });

        // Price range & inputs
        const minPriceInput = document.getElementById("minPriceInput");
        const maxPriceInput = document.getElementById("maxPriceInput");
        const rangeSlider = document.getElementById("priceRangeSlider");
        const sliderMaxLabel = document.getElementById("sliderMaxLabel");

        if (minPriceInput) {
            minPriceInput.addEventListener("input", e => {
                state.catalogFilters.minPrice = e.target.value ? Number(e.target.value) : null;
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        }
        if (maxPriceInput) {
            maxPriceInput.addEventListener("input", e => {
                state.catalogFilters.maxPrice = e.target.value ? Number(e.target.value) : null;
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        }
        if (rangeSlider) {
            rangeSlider.addEventListener("input", e => {
                const val = Number(e.target.value);
                state.catalogFilters.maxRange = val;
                state.catalogFilters.maxPrice = val;
                if (sliderMaxLabel) sliderMaxLabel.textContent = formatPrice(val);
                if (maxPriceInput) maxPriceInput.value = val;
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        }

        // Sale & stock checkboxes
        const saleCb = document.getElementById("onlySaleCheckbox");
        const stockCb = document.getElementById("inStockCheckbox");
        if (saleCb) {
            saleCb.addEventListener("change", e => {
                state.catalogFilters.onlySale = e.target.checked;
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        }
        if (stockCb) {
            stockCb.addEventListener("change", e => {
                state.catalogFilters.inStock = e.target.checked;
                state.catalogFilters.currentPage = 1;
                renderCatalog();
            });
        }

        // Inline catalog search
        const inlineSearch = document.getElementById("catalogSearchInput");
        const clearInlineBtn = document.getElementById("clearInlineSearchBtn");
        if (inlineSearch) {
            inlineSearch.addEventListener("input", e => {
                state.catalogFilters.searchQuery = e.target.value.trim().toLowerCase();
                state.catalogFilters.currentPage = 1;
                if (clearInlineBtn) {
                    clearInlineBtn.style.display = state.catalogFilters.searchQuery ? "block" : "none";
                }
                renderCatalog();
            });
        }
        if (clearInlineBtn && inlineSearch) {
            clearInlineBtn.addEventListener("click", () => {
                inlineSearch.value = "";
                state.catalogFilters.searchQuery = "";
                clearInlineBtn.style.display = "none";
                renderCatalog();
            });
        }

        // Sort select
        const sortSelect = document.getElementById("sortSelect");
        if (sortSelect) {
            sortSelect.addEventListener("change", e => {
                state.catalogFilters.sortBy = e.target.value;
                renderCatalog();
            });
        }

        // Grid / List view buttons
        const gridViewBtn = document.getElementById("gridViewBtn");
        const listViewBtn = document.getElementById("listViewBtn");
        if (gridViewBtn && listViewBtn) {
            gridViewBtn.addEventListener("click", () => {
                state.catalogFilters.viewMode = "grid";
                gridViewBtn.classList.add("active");
                listViewBtn.classList.remove("active");
                grid.classList.remove("list-view");
            });
            listViewBtn.addEventListener("click", () => {
                state.catalogFilters.viewMode = "list";
                listViewBtn.classList.add("active");
                gridViewBtn.classList.remove("active");
                grid.classList.add("list-view");
            });
        }

        // Reset buttons
        const resetAll = () => {
            state.catalogFilters = {
                category: "all",
                pets: [],
                brands: [],
                minPrice: null,
                maxPrice: null,
                maxRange: 1500000,
                onlySale: false,
                inStock: true,
                searchQuery: "",
                sortBy: "popular",
                viewMode: state.catalogFilters.viewMode,
                currentPage: 1,
                perPage: 6
            };
            syncFilterInputsFromState();
            renderCatalog();
        };

        document.getElementById("resetAllFiltersBtn")?.addEventListener("click", resetAll);
        document.getElementById("emptyResetBtn")?.addEventListener("click", resetAll);

        // Mobile sidebar drawer toggle
        const sidebar = document.getElementById("catalogSidebar");
        document.getElementById("openMobileFiltersBtn")?.addEventListener("click", () => {
            sidebar?.classList.add("open");
            document.getElementById("drawerOverlay")?.classList.add("active");
        });
        document.getElementById("closeSidebarBtn")?.addEventListener("click", () => {
            sidebar?.classList.remove("open");
            document.getElementById("drawerOverlay")?.classList.remove("active");
        });

        renderCatalog();
    }

    function syncQuickPetPills() {
        const pills = document.querySelectorAll("#quickPetPills .pill-filter");
        pills.forEach(p => {
            const pet = p.dataset.pet;
            if (pet === "all") {
                p.classList.toggle("active", state.catalogFilters.pets.length === 0);
            } else {
                p.classList.toggle("active", state.catalogFilters.pets.length === 1 && state.catalogFilters.pets[0] === pet);
            }
        });
    }

    function syncFilterInputsFromState() {
        const f = state.catalogFilters;
        document.querySelectorAll('input[name="catFilter"]').forEach(r => {
            r.checked = r.value === f.category;
        });
        document.querySelectorAll('input[name="petFilter"]').forEach(cb => {
            cb.checked = f.pets.includes(cb.value);
        });
        document.querySelectorAll('input[name="brandFilter"]').forEach(cb => {
            cb.checked = f.brands.includes(cb.value);
        });
        const saleCb = document.getElementById("onlySaleCheckbox");
        if (saleCb) saleCb.checked = f.onlySale;
        const inlineSearch = document.getElementById("catalogSearchInput");
        if (inlineSearch) inlineSearch.value = f.searchQuery;
        syncQuickPetPills();
    }

    function renderCatalog() {
        const grid = document.getElementById("catalogProductsGrid");
        const emptyState = document.getElementById("emptyCatalogState");
        const countEl = document.getElementById("totalProductsCount");
        const mobileCountEl = document.getElementById("mobileResultCount");
        const tagsContainer = document.getElementById("activeFilterTags");
        const paginationEl = document.getElementById("catalogPagination");
        if (!grid) return;

        const f = state.catalogFilters;

        let filtered = PRODUCTS_DB.filter(p => {
            if (f.category !== "all" && p.category !== f.category) return false;
            if (f.pets.length > 0 && !f.pets.includes(p.pet)) return false;
            if (f.brands.length > 0 && !f.brands.includes(p.brand)) return false;
            if (f.minPrice !== null && p.price < f.minPrice) return false;
            if (f.maxPrice !== null && p.price > f.maxPrice) return false;
            if (f.onlySale && !p.oldPrice) return false;
            if (f.inStock && !p.inStock) return false;
            if (f.searchQuery) {
                const hay = `${p.title} ${p.brand} ${p.description} ${getCategoryLabel(p.category)}`.toLowerCase();
                if (!hay.includes(f.searchQuery)) return false;
            }
            return true;
        });

        // Sorting
        if (f.sortBy === "price-asc") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (f.sortBy === "price-desc") {
            filtered.sort((a, b) => b.price - a.price);
        } else if (f.sortBy === "rating") {
            filtered.sort((a, b) => b.rating - a.rating);
        } else if (f.sortBy === "discount") {
            filtered.sort((a, b) => {
                const dA = a.oldPrice ? (a.oldPrice - a.price) / a.oldPrice : 0;
                const dB = b.oldPrice ? (b.oldPrice - b.price) / b.oldPrice : 0;
                return dB - dA;
            });
        } else {
            filtered.sort((a, b) => b.reviews - a.reviews);
        }

        if (countEl) countEl.textContent = filtered.length;
        if (mobileCountEl) mobileCountEl.textContent = `${filtered.length} ta mahsulot`;

        // Active filter chips
        if (tagsContainer) {
            const chips = [];
            if (f.category !== "all") chips.push(getCategoryLabel(f.category));
            f.pets.forEach(pet => chips.push(getPetLabel(pet)));
            f.brands.forEach(b => chips.push(b));
            if (f.onlySale) chips.push("Chegirmadagilar");
            if (f.searchQuery) chips.push(`"${f.searchQuery}"`);
            tagsContainer.innerHTML = chips.map(c => `<span class="filter-chip">${c}</span>`).join("");
        }

        // Pagination
        const totalPages = Math.max(1, Math.ceil(filtered.length / f.perPage));
        if (f.currentPage > totalPages) f.currentPage = 1;
        const start = (f.currentPage - 1) * f.perPage;
        const pageItems = filtered.slice(start, start + f.perPage);

        if (filtered.length === 0) {
            grid.innerHTML = "";
            if (emptyState) emptyState.style.display = "block";
            if (paginationEl) paginationEl.innerHTML = "";
            return;
        }

        if (emptyState) emptyState.style.display = "none";
        grid.innerHTML = pageItems.map(createProductCardHTML).join("");

        if (paginationEl) {
            if (totalPages <= 1) {
                paginationEl.innerHTML = "";
            } else {
                let btns = `<button type="button" class="page-btn" ${f.currentPage === 1 ? "disabled" : ""} data-page="${f.currentPage - 1}"><i class="fa-solid fa-chevron-left"></i></button>`;
                for (let i = 1; i <= totalPages; i++) {
                    btns += `<button type="button" class="page-btn ${i === f.currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
                }
                btns += `<button type="button" class="page-btn" ${f.currentPage === totalPages ? "disabled" : ""} data-page="${f.currentPage + 1}"><i class="fa-solid fa-chevron-right"></i></button>`;
                paginationEl.innerHTML = btns;

                paginationEl.querySelectorAll(".page-btn").forEach(btn => {
                    btn.addEventListener("click", () => {
                        const page = Number(btn.dataset.page);
                        if (page >= 1 && page <= totalPages) {
                            state.catalogFilters.currentPage = page;
                            renderCatalog();
                            window.scrollTo({ top: 180, behavior: "smooth" });
                        }
                    });
                });
            }
        }
    }

    function renderAllProductGrids() {
        const homeGrid = document.getElementById("homeFeaturedGrid");
        if (homeGrid) {
            const activeTab = document.querySelector("#homeProductTabs .tab-btn.active")?.dataset.filter || "all";
            const list = activeTab === "all" ? PRODUCTS_DB.slice(0, 8) : PRODUCTS_DB.filter(p => p.category === activeTab);
            homeGrid.innerHTML = list.map(createProductCardHTML).join("");
        }
        if (document.getElementById("catalogProductsGrid")) {
            renderCatalog();
        }
    }

    // ======================================================================
    // 8. Global Event Delegation (Cart, Wishlist, Quick View, Drawers)
    // ======================================================================
    function initGlobalEvents() {
        document.addEventListener("click", e => {
            const addBtn = e.target.closest(".add-to-cart-btn");
            if (addBtn) {
                addToCart(addBtn.dataset.id, 1);
                return;
            }

            const wishBtn = e.target.closest(".wishlist-toggle");
            if (wishBtn) {
                toggleWishlist(wishBtn.dataset.id);
                return;
            }

            const qvBtn = e.target.closest(".quick-view-trigger");
            if (qvBtn) {
                openQuickView(qvBtn.dataset.id);
                return;
            }

            const minusBtn = e.target.closest(".cart-qty-minus");
            if (minusBtn) {
                updateCartQty(minusBtn.dataset.id, -1);
                return;
            }

            const plusBtn = e.target.closest(".cart-qty-plus");
            if (plusBtn) {
                updateCartQty(plusBtn.dataset.id, 1);
                return;
            }

            const removeBtn = e.target.closest(".cart-remove-btn");
            if (removeBtn) {
                removeFromCart(removeBtn.dataset.id);
                return;
            }
        });

        // Drawers & Overlay
        const overlay = document.getElementById("drawerOverlay");
        const cartDrawer = document.getElementById("cartDrawer");
        const wishDrawer = document.getElementById("wishlistDrawer");

        const closeAllDrawers = () => {
            cartDrawer?.classList.remove("open");
            wishDrawer?.classList.remove("open");
            document.getElementById("catalogSidebar")?.classList.remove("open");
            overlay?.classList.remove("active");
        };

        document.getElementById("openCartBtn")?.addEventListener("click", () => {
            cartDrawer?.classList.add("open");
            overlay?.classList.add("active");
        });
        document.getElementById("closeCartBtn")?.addEventListener("click", closeAllDrawers);

        document.getElementById("openWishlistBtn")?.addEventListener("click", () => {
            wishDrawer?.classList.add("open");
            overlay?.classList.add("active");
        });
        document.getElementById("closeWishlistBtn")?.addEventListener("click", closeAllDrawers);

        overlay?.addEventListener("click", closeAllDrawers);

        // Catalog Dropdown & Mobile Menu
        document.getElementById("catalogDropdownBtn")?.addEventListener("click", e => {
            e.stopPropagation();
            document.getElementById("catalogMenu")?.classList.toggle("show");
        });
        document.addEventListener("click", () => {
            document.getElementById("catalogMenu")?.classList.remove("show");
        });

        document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
            document.getElementById("mainNav")?.classList.toggle("mobile-open");
        });

        // Promo code application
        document.getElementById("applyPromoBtn")?.addEventListener("click", () => {
            const input = document.getElementById("promoInput");
            const msg = document.getElementById("promoMessage");
            if (!input || !msg) return;

            const code = input.value.trim().toUpperCase();
            if (code === PROMO_CODE_VALID) {
                state.promoApplied = true;
                saveState();
                updateCartUI();
                msg.style.color = "var(--accent-mint)";
                msg.textContent = "ZOO15 promokodi qo'llandi — 15% chegirma hisoblandi!";
                showToast("ZOO15 promokodi faollashtirildi (-15%)", "success");
            } else {
                msg.style.color = "var(--danger-red)";
                msg.textContent = "Noto'g'ri promokod. Sinab ko'ring: ZOO15";
            }
        });

        // Quick View & Checkout Modals
        const qvModal = document.getElementById("quickViewModal");
        const coModal = document.getElementById("checkoutModal");

        document.getElementById("closeQuickViewBtn")?.addEventListener("click", () => qvModal?.classList.remove("active"));
        qvModal?.addEventListener("click", e => {
            if (e.target === qvModal) qvModal.classList.remove("active");
        });

        document.getElementById("checkoutBtn")?.addEventListener("click", () => {
            if (state.cart.length === 0) {
                showToast("Savatchangiz bo'sh! Avval mahsulot tanlang.");
                return;
            }
            closeAllDrawers();
            updateCartUI();
            coModal?.classList.add("active");
        });

        document.getElementById("closeCheckoutBtn")?.addEventListener("click", () => coModal?.classList.remove("active"));
        coModal?.addEventListener("click", e => {
            if (e.target === coModal) coModal.classList.remove("active");
        });

        document.getElementById("checkoutForm")?.addEventListener("submit", e => {
            e.preventDefault();
            const name = document.getElementById("custName")?.value.trim();
            showToast(`Rahmat, ${name}! Buyurtmangiz qabul qilindi, tez orada bog'lanamiz.`, "success");
            state.cart = [];
            state.promoApplied = false;
            saveState();
            updateCartUI();
            coModal?.classList.remove("active");
            e.target.reset();
        });

        // Header Live Search
        const searchInput = document.getElementById("headerSearchInput");
        const suggestionsBox = document.getElementById("searchSuggestions");
        const searchForm = document.getElementById("headerSearchForm");

        if (searchInput && suggestionsBox) {
            searchInput.addEventListener("input", () => {
                const q = searchInput.value.trim().toLowerCase();
                if (q.length < 2) {
                    suggestionsBox.classList.remove("active");
                    return;
                }
                const matches = PRODUCTS_DB.filter(p =>
                    p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
                ).slice(0, 5);

                if (matches.length === 0) {
                    suggestionsBox.classList.remove("active");
                    return;
                }

                suggestionsBox.innerHTML = matches.map(m => `
                    <div class="suggestion-item" data-id="${m.id}">
                        <img src="${m.image}" alt="${m.title}">
                        <div class="suggestion-meta">
                            <strong>${m.title}</strong>
                            <span>${formatPrice(m.price)}</span>
                        </div>
                    </div>
                `).join("");
                suggestionsBox.classList.add("active");

                suggestionsBox.querySelectorAll(".suggestion-item").forEach(item => {
                    item.addEventListener("click", () => {
                        suggestionsBox.classList.remove("active");
                        openQuickView(item.dataset.id);
                    });
                });
            });
        }

        if (searchForm) {
            searchForm.addEventListener("submit", e => {
                e.preventDefault();
                const q = encodeURIComponent(searchInput?.value.trim() || "");
                const cat = document.getElementById("searchCategorySelect")?.value || "all";
                const queryStr = cat !== "all" ? `?category=${cat}&q=${q}` : `?q=${q}`;
                window.location.href = `items.html${queryStr}`;
            });
        }

        // FAQ Accordion (about.html)
        document.querySelectorAll(".faq-question").forEach(btn => {
            btn.addEventListener("click", () => {
                const item = btn.closest(".faq-item");
                item?.classList.toggle("active");
            });
        });

        // Vet Consultation, Contact & Newsletter Forms
        document.getElementById("vetConsultForm")?.addEventListener("submit", e => {
            e.preventDefault();
            showToast("So'rovingiz yuborildi! Veterinarimiz 15 daqiqa ichida qo'ng'iroq qiladi.", "success");
            e.target.reset();
        });

        document.getElementById("contactMessageForm")?.addEventListener("submit", e => {
            e.preventDefault();
            showToast("Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beramiz.", "success");
            e.target.reset();
        });

        document.getElementById("newsletterForm")?.addEventListener("submit", e => {
            e.preventDefault();
            showToast("Yangiliklar va maxsus takliflarga obuna bo'ldingiz!", "success");
            e.target.reset();
        });
    }

    // ======================================================================
    // 9. Initialization on DOM Ready
    // ======================================================================
    document.addEventListener("DOMContentLoaded", () => {
        initGlobalEvents();
        updateCartUI();
        updateWishlistUI();
        initHomePage();
        initCatalogPage();
    });
})();