/* ========================================
   CENDANA CATERING - SCRIPT.JS
   Complete JavaScript Functionality
   ======================================== */

// ========================================
// MENU DATA
// ========================================
const menuData = {
    sapi: {
        categoryName: "Olahan Sapi",
        icon: "fa-cow",
        items: [
            { id: "sapi-1", name: "Rendang", price: 35000, description: "Daging sapi yang dimasak dengan santan dan rempah khas Padang", image: "rendang.jpg" },
            { id: "sapi-2", name: "Dendeng Balado", price: 32000, description: "Irisan daging sapi tipis dengan sambal merah", image: "dendeng balado.jpg" },
            { id: "sapi-3", name: "Dendeng Batokok", price: 33000, description: "Dendeng yang dipukul dan disajikan dengan sambal hijau", image: "dendeng batokok.jpg" },
            { id: "sapi-4", name: "Gulai Cincang", price: 30000, description: "Daging sapi cincang dalam kuah gulai yang kaya rempah", image: "gulai cincang.jpg" },
            { id: "sapi-5", name: "Paru Goreng", price: 25000, description: "Paru sapi yang digoreng crispy dengan bumbu gurih", image: "paru goreng.jpg" }
        ]
    },
    ayam: {
        categoryName: "Olahan Ayam",
        icon: "fa-drumstick-bite",
        items: [
            { id: "ayam-1", name: "Ayam Pop", price: 28000, description: "Ayam rebus dengan kuah kuning khas Padang", image: "ayam pop.jpg" },
            { id: "ayam-2", name: "Gulai Ayam", price: 30000, description: "Ayam dimasak dalam kuah gulai yang gurih", image: "gulai ayam.jpg" },
            { id: "ayam-3", name: "Ayam Bakar", price: 32000, description: "Ayam bakar dengan Bumbu Rica khas Minang", image: "ayam bakar.jpg" },
            { id: "ayam-4", name: "Ayam Goreng Lado Mudo", price: 29000, description: "Ayam goreng dengan sambal hijau pedas", image: "ayam goreng lado mudo.jpg" }
        ]
    },
    seafood: {
        categoryName: "Seafood",
        icon: "fa-fish",
        items: [
            { id: "sea-1", name: "Ikan Asam Padeh", price: 38000, description: "Ikan dalam kuah asam pedas khas Minang", image: "ikan asem padeh.jpg" },
            { id: "sea-2", name: "Gulai Kepala Ikan Kakap", price: 45000, description: "Kepala ikan kakap dalam kuah gulai yang lezat", image: "gulai kepala ikan.jpg" },
            { id: "sea-3", name: "Sambalado Udang", price: 40000, description: "Udang dengan sambal merah khas Padang", image: "sambalado udang.jpg" },
            { id: "sea-4", name: "Cumi Saus Hitam", price: 42000, description: "Cumi-cumi dengan saus hitam yang gurih", image: "cumi saos hitam.jpg" }
        ]
    },
    "khas-kaili": {
        categoryName: "Khas Kaili (Sulteng)",
        icon: "fa-mountain-sun",
        items: [
            { id: "kaili-1", name: "Bubur Kaili", price: 20000, description: "Bubur tradisional khas Kaili Sulawesi Tengah", image: "uta kelo.jpg" },
            { id: "kaili-2", name: "Uta Dada", price: 25000, description: "Ikan pari bakar dengan bumbu khusus", image: "uta dada.jpg" },
            { id: "kaili-3", name: "Penja", price: 22000, description: "Makanan tradisional khas Kaili", image: "penja.jpg" },
            { id: "kaili-4", name: "Duo", price: 23000, description: "Makanan khas pasangan dari Kaili", image: "duo.jpg" },
            { id: "kaili-5", name: "Ikan Palumara", price: 35000, description: "Ikan bakar dengan ikan segar dari Sulteng", image: "ikan palumarah.jpg" },
            { id: "kaili-6", name: "Sayur Kelor (Uta Kelo)", price: 18000, description: "Sayur kelor khas Kaili yang menyehatkan", image: "uta kelo.jpg" }
        ]
    },
    pendamping: {
        categoryName: "Pendamping",
        icon: "fa-bowl-food",
        items: [
            { id: "pend-1", name: "Gulai Nangka", price: 15000, description: "Sayur nangka muda dalam kuah gulai", image: "gulai nangka.jpg" },
            { id: "pend-2", name: "Daun Singkong", price: 12000, description: "Sayur daun singkong yang lezat", image: "daun singkong.jpg" },
            { id: "pend-3", name: "Sambal Ijo", price: 8000, description: "Sambal hijau pedas khas Padang", image: "sambal ijo.jpg" },
            { id: "pend-4", name: "Telur Dadar Padang", price: 10000, description: "Telur dadar tebal dengan campuran oncom", image: "telur dadar padang.jpg" }
        ]
    }
};

// Custom order options
const customOptions = {
    proteins: [
        { id: "protein-sapi", name: "Daging Sapi", price: 35000 },
        { id: "protein-ayam", name: "Ayam", price: 28000 },
        { id: "protein-udang", name: "Udang", price: 40000 },
        { id: "protein-ikan", name: "Ikan", price: 38000 }
    ],
    vegetables: [
        { id: "veg-nangka", name: "Gulai Nangka", price: 15000 },
        { id: "veg-singkong", name: "Daun Singkong", price: 12000 },
        { id: "veg-kelor", name: "Sayur Kelor", price: 12000 },
        { id: "veg-tauge", name: "Tauge", price: 8000 },
        { id: "sambal-ijo", name: "Sambal Ijo", price: 8000 },
        { id: "sambal-merah", name: "Sambal Merah", price: 8000 }
    ]
};

const spicyLabels = ["Tidak Pedas", "Tidak Pedas", "Sedang", "Pedas", "Pedas", "Sangat Pedas"];

// ========================================
// STATE MANAGEMENT
// ========================================
let cart = [];
let currentCategory = "sapi";

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener("DOMContentLoaded", function() {
    initializeMenu();
    initializeCustomOrder();
    renderCart();
});

// ========================================
// MENU FUNCTIONALITY
// ========================================
function initializeMenu() {
    // Set up tab buttons
    const tabButtons = document.querySelectorAll(".tab-btn");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active tab
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // Update current category and render
            currentCategory = btn.dataset.category;
            renderMenu();
        });
    });
    
    // Initial render
    renderMenu();
}

function renderMenu() {
    const menuGrid = document.getElementById("menu-grid");
    const category = menuData[currentCategory];
    
    if (!category) return;
    
    const html = category.items.map(item => `
        <div class="menu-card">
            <div class="menu-card-image">
                <span class="menu-card-category">${category.categoryName}</span>
                ${item.image ? `<img src="${item.image}" alt="${item.name}" class="menu-img">` : `<i class="fas ${category.icon}"></i>`}
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-desc">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">Rp ${item.price.toLocaleString("id-ID")}</span>
                    <button class="btn-add" onclick="addToCart('${item.id}', '${item.name}', ${item.price})">
                        <i class="fas fa-cart-plus"></i> Tambah
                    </button>
                </div>
            </div>
        </div>
    `).join("");
    
    menuGrid.innerHTML = html;
}

// ========================================
// CUSTOM ORDER FUNCTIONALITY
// ========================================
function initializeCustomOrder() {
    // Populate protein options
    const proteinContainer = document.getElementById("protein-options");
    proteinContainer.innerHTML = customOptions.proteins.map(protein => `
        <label class="checkbox-item">
            <input type="checkbox" name="protein" value="${protein.id}" data-name="${protein.name}" data-price="${protein.price}">
            <span>${protein.name}</span>
        </label>
    `).join("");
    
    // Populate vegetable options
    const vegetableContainer = document.getElementById("vegetable-options");
    vegetableContainer.innerHTML = customOptions.vegetables.map(veg => `
        <label class="checkbox-item">
            <input type="checkbox" name="vegetable" value="${veg.id}" data-name="${veg.name}" data-price="${veg.price}">
            <span>${veg.name}</span>
        </label>
    `).join("");
    
    // Form submission
    const form = document.getElementById("custom-order-form");
    form.addEventListener("submit", handleCustomOrderSubmit);
}

function updateSpicyLevel(value) {
    const label = document.getElementById("spicy-label");
    const icons = document.getElementById("spicy-icons");
    const level = parseInt(value);
    
    label.textContent = spicyLabels[level];
    
    // Update icon colors based on level
    const iconColors = ["#27AE60", "#27AE60", "#F1C40F", "#E67E22", "#E74C3C", "#8B0000"];
    icons.style.color = iconColors[level];
    
    // Show appropriate number of pepper icons
    let pepperHtml = "";
    for (let i = 0; i <= level; i++) {
        if (i === 0) {
            pepperHtml += '<i class="fas fa-snowflake" style="color: #3498DB;"></i> ';
        } else {
            pepperHtml += '<i class="fas fa-pepper-hot" style="color: ' + iconColors[i] + ';"></i> ';
        }
    }
    icons.innerHTML = pepperHtml;
}

function handleCustomOrderSubmit(e) {
    e.preventDefault();
    
    // Get selected values
    const form = e.target;
    const Karbohidrat = form.querySelector('input[name="karbohidrat"]:checked').value;
    
    // Get selected proteins
    const selectedProteins = [];
    const proteinCheckboxes = form.querySelectorAll('input[name="protein"]:checked');
    proteinCheckboxes.forEach(cb => {
        selectedProteins.push({
            name: cb.dataset.name,
            price: parseInt(cb.dataset.price)
        });
    });
    
    // Get selected vegetables
    const selectedVegetables = [];
    const vegCheckboxes = form.querySelectorAll('input[name="vegetable"]:checked');
    vegCheckboxes.forEach(cb => {
        selectedVegetables.push({
            name: cb.dataset.name,
            price: parseInt(cb.dataset.price)
        });
    });
    
    // Get spicy level
    const spicyLevel = form.querySelector('#spicy-level').value;
    
    // Get notes
    const notes = form.querySelector('#order-notes').value;
    
    // Validate
    if (selectedProteins.length === 0) {
        alert("Silakan pilih setidaknya satu jenis daging!");
        return;
    }
    
    // Build custom order item
    const customItem = {
        id: "custom-" + Date.now(),
        name: "Paket Custom",
        type: "custom",
        Karbohidrat,
        proteins: selectedProteins,
        vegetables: selectedVegetables,
        spicyLevel: spicyLabels[spicyLevel],
        notes,
        price: calculateCustomPrice(selectedProteins, selectedVegetables)
    };
    
    // Add to cart
    addCustomToCart(customItem);
    
    // Reset form
    form.reset();
    updateSpicyLevel(2);
    
    // Show success message
    alert("Pesanan custom berhasil ditambahkan ke keranjang!");
}

function calculateCustomPrice(proteins, vegetables) {
    const proteinTotal = proteins.reduce((sum, p) => sum + p.price, 0);
    const vegTotal = vegetables.reduce((sum, v) => sum + v.price, 0);
    return proteinTotal + vegTotal;
}

// ========================================
// CART FUNCTIONALITY
// ========================================
function addToCart(id, name, price) {
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === id && item.type !== "custom");
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id,
            name,
            price,
            quantity: 1,
            type: "regular"
        });
    }
    
    renderCart();
    toggleCart(true);
}

function addCustomToCart(customItem) {
    cart.push(customItem);
    renderCart();
    toggleCart(true);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        renderCart();
    }
}

function renderCart() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Render cart items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang Anda kosong</p>';
        cartTotal.textContent = "Rp 0";
        return;
    }
    
    const html = cart.map((item, index) => {
        if (item.type === "custom") {
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-details">
                            <small>Karbohidrat: ${item.Karbohidrat}</small><br>
                            <small>Daging: ${item.proteins.map(p => p.name).join(", ")}</small><br>
                            <small>Sayur: ${item.vegetables.map(v => v.name).join(", ")}</small><br>
                            <small>Pedas: ${item.spicyLevel}</small>
                        </div>
                        <div class="cart-item-price">Rp ${item.price.toLocaleString("id-ID")}</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        } else {
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">Rp ${item.price.toLocaleString("id-ID")}</div>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }
    }).join("");
    
    cartItemsContainer.innerHTML = html;
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = "Rp " + total.toLocaleString("id-ID");
}

function toggleCart(forceOpen = false) {
    const sidebar = document.getElementById("cart-sidebar");
    const overlay = document.getElementById("cart-overlay");
    
    if (forceOpen) {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    } else {
        sidebar.classList.toggle("active");
        overlay.classList.toggle("active");
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang Anda kosong!");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Terima kasih! Total pesanan Anda adalah Rp ${total.toLocaleString("id-ID")}\n\nKami akan menghubungi Anda untuk konfirmasi pesanan.`);
    
    // Clear cart
    cart = [];
    renderCart();
    toggleCart();
}

// ========================================
// CHATBOT FUNCTIONALITY (OLLAMA API)
// ========================================

// Available Ollama models to try (in order of preference)
const OLLAMA_MODELS = ["llama3", "llama3.2", "mistral", "llama2", "phi3", "gemma:2b"];
let currentModel = OLLAMA_MODELS[0];

// Function to check available models and select the first one that works
async function checkAvailableModels() {
    try {
        const response = await fetch("http://localhost:11434/api/tags", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            if (data.models && data.models.length > 0) {
                // Use the first available model
                currentModel = data.models[0].name;
                console.log("Using Ollama model:", currentModel);
                return true;
            }
        }
    } catch (error) {
        console.log("Could not get model list, using default");
    }
    return false;
}

// Try to find a working model
async function findWorkingModel() {
    for (const model of OLLAMA_MODELS) {
        try {
            const response = await fetch("http://localhost:11434/api/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: model,
                    prompt: "Hello",
                    stream: false
                }),
                signal: AbortSignal.timeout(5000) // 5 second timeout
            });
            
            if (response.ok) {
                currentModel = model;
                console.log("Found working model:", model);
                return true;
            }
        } catch (error) {
            // Try next model
            continue;
        }
    }
    return false;
}

function toggleChatbot() {
    const container = document.getElementById("chatbot-container");
    container.classList.toggle("active");
    
    // Try to initialize Ollama connection when chatbot is opened
    if (container.classList.contains("active")) {
        checkAvailableModels().then(() => {
            findWorkingModel();
        });
    }
}

function handleChatKeyPress(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
}

async function sendMessage() {
    const input = document.getElementById("chat-input");
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, "user");
    input.value = "";
    
    // Show loading state
    const messagesContainer = document.getElementById("chatbot-messages");
    const loadingDiv = document.createElement("div");
    loadingDiv.className = "bot-message";
    loadingDiv.id = "loading-message";
    loadingDiv.innerHTML = `
        <i class="fas fa-robot"></i>
        <p>Mengetik...</p>
    `;
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Try each model until one works
    let success = false;
    let lastError = null;
    
    for (const model of OLLAMA_MODELS) {
        try {
            // Send to Ollama API
            const response = await fetch("http://localhost:11434/api/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: model,
                    prompt: `Anda adalah asisten catering bernama "Cendana" yang ramah dan membantu. 

Profil Anda:
- Anda adalah asisten catering Cendana Catering
- Anda membantu pelanggan memilih menu berdasarkan selera mereka
- Anda memiliki pengetahuan tentang masakan khas Padang dan Kaili
- Anda selalu ramah, helpful, dan antusias dalam membantu
- Berikan rekomendasi yang sesuai dengan preferensi customer
- Jika ada yang tidak Anda ketahui, katakan dengan jujur

Menu yang tersedia:
- Olahan Sapi: Rendang, Dendeng Balado, Dendeng Batokok, Gulai Cincang, Paru Goreng
- Olahan Ayam: Ayam Pop, Gulai Ayam, Ayam Bakar, Ayam Goreng Lado Mudo
- Seafood: Ikan Asam Padeh, Gulai Kepala Ikan Kakap, Sambalado Udang, Cumi Saus Hitam
- Khas Kaili: Bubur Kaili, Uta Dada, Penja, Duo, Ikan Palumara, Sayur Kelor
- Pendamping: Gulai Nangka, Daun Singkong, Sambal Ijo, Telur Dadar Padang

Customer bertanya: ${message}

Berikan jawaban yang helpful, ramah, dan dalam bahasa Indonesia yang baik. Jaga respons Anda tetap singkat dan informative (maksimal 2-3 paragraf).`,
                    stream: false
                })
            });
            
            // Remove loading message
            const loadingMsg = document.getElementById("loading-message");
            if (loadingMsg) {
                loadingMsg.remove();
            }
            
            if (!response.ok) {
                throw new Error(`Model ${model} failed`);
            }
            
            const data = await response.json();
            
            // Add bot response to chat
            if (data.response) {
                addMessage(data.response, "bot");
                success = true;
                break;
            }
            
        } catch (error) {
            lastError = error;
            console.log(`Model ${model} failed:`, error.message);
            continue;
        }
    }
    
    if (!success) {
        // Remove loading message if still there
        const loadingMsg = document.getElementById("loading-message");
        if (loadingMsg) {
            loadingMsg.remove();
        }
        
        // Fallback responses when Ollama is not available
        const fallbackResponses = [
            "Maaf, saya sedang tidak dapat terhubung ke server Ollama. Namun, saya dengan senang hati membantu Anda memilih menu! Anda bisa langsung melihat menu di atas atau membuat pesanan custom.",
            "Sepertinya ada masalah dengan koneksi Ollama. Jangan khawatir! Saya tetap siap membantu. Silakan beri tahu Anda menyukai makanan apa - pedas, gurih, atau yang lebih ringan?",
            "Maaf, server AI sedang tidak tersedia. Namun Anda bisa langsung melihat menu kami di bagian atas atau hubungi kami melalui kontak yang tersedia!"
        ];
        
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        addMessage(randomResponse, "bot");
    }
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById("chatbot-messages");
    
    const messageDiv = document.createElement("div");
    messageDiv.className = sender === "user" ? "user-message" : "bot-message";
    
    const icon = sender === "user" ? "" : '<i class="fas fa-robot"></i>';
    
    messageDiv.innerHTML = `
        ${icon}
        <p>${text}</p>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function scrollToSection(selector) {
    document.querySelector(selector).scrollIntoView({
        behavior: "smooth"
    });
}

function toggleMobileMenu() {
    const navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("active");
}

// Initialize spicy level on load
updateSpicyLevel(2);
