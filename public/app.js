/* ========================================
   CENDANA CATERING - FRONTEND APP.JS
   JavaScript for Frontend
   ======================================== */

// ========================================
// CONFIGURATION
// ========================================
const API_BASE_URL = 'http://localhost:3000/api';

// ========================================
// STATE MANAGEMENT
// ========================================
let cart = [];
let menuData = {};
let currentCategory = '';

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    loadMenusFromAPI();
    initializeCustomOrder();
    renderCart();
});

// ========================================
// API FUNCTIONS
// ========================================

// Load menus from backend API
async function loadMenusFromAPI() {
    const loadingElement = document.getElementById('loading-menus');
    
    try {
        const response = await fetch(`${API_BASE_URL}/menus`);
        const result = await response.json();
        
        if (result.success) {
            menuData = result.data;
            initializeMenuTabs();
            renderMenu(currentCategory);
        } else {
            console.error('Failed to load menus:', result.message);
            loadingElement.innerHTML = '<p>Gagal memuat menu. Silakan coba lagi.</p>';
        }
    } catch (error) {
        console.error('Error loading menus:', error);
        loadingElement.innerHTML = `
            <p>Gagal terhubung ke server.</p>
            <small>Pastikan backend server sedang berjalan pada port 3000</small>
        `;
    }
}

// Initialize menu tabs from API data
function initializeMenuTabs() {
    const tabsContainer = document.getElementById('menu-tabs');
    const categories = Object.keys(menuData);
    
    if (categories.length === 0) {
        return;
    }
    
    currentCategory = categories[0];
    
    const tabsHTML = categories.map((category, index) => `
        <button class="tab-btn ${index === 0 ? 'active' : ''}" 
                data-category="${category}"
                onclick="switchCategory('${category}')">
            ${category}
        </button>
    `).join('');
    
    tabsContainer.innerHTML = tabsHTML;
}

// Switch menu category
function switchCategory(category) {
    currentCategory = category;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
    
    renderMenu(category);
}

// Render menu items
function renderMenu(category) {
    const menuGrid = document.getElementById('menu-grid');
    const items = menuData[category];
    
    if (!items || items.length === 0) {
        menuGrid.innerHTML = '<p class="loading">Tidak ada menu dalam kategori ini</p>';
        return;
    }
    
    // Get icon for category
    const categoryIcons = {
        'Olahan Sapi': 'fa-cow',
        'Olahan Ayam': 'fa-drumstick-bite',
        'Seafood': 'fa-fish',
        'Khas Kaili': 'fa-mountain-sun',
        'Pendamping': 'fa-bowl-food',
        'Karbohidrat': 'fa-bowl-rice'
    };
    
    const icon = categoryIcons[category] || 'fa-utensils';
    
    const html = items.map(item => `
        <div class="menu-card">
            <div class="menu-card-image">
                <span class="menu-card-category">${category}</span>
                <i class="fas ${icon}"></i>
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.nama_menu}</h3>
                <p class="menu-card-desc">${item.deskripsi || ''}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">Rp ${parseInt(item.harga).toLocaleString('id-ID')}</span>
                    <button class="btn-add" onclick="addToCart(${item.id}, '${item.nama_menu}', ${item.harga}, '${category}')">
                        <i class="fas fa-cart-plus"></i> Tambah
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    menuGrid.innerHTML = html;
}

// ========================================
// CUSTOM ORDER FUNCTIONALITY
// ========================================
function initializeCustomOrder() {
    // Populate Karbohydrat options
    const carboContainer = document.getElementById('karbohidrat-options');
    carboContainer.innerHTML = `
        <label class="radio-card">
            <input type="radio" name="karbohidrat" value="Nasi Putih" data-price="5000" checked>
            <div class="radio-content">
                <i class="fas fa-bowl-rice"></i>
                <span>Nasi Putih (Rp 5.000)</span>
            </div>
        </label>
        <label class="radio-card">
            <input type="radio" name="karbohydrat" value="Bubur" data-price="6000">
            <div class="radio-content">
                <i class="fas fa-bowl-food"></i>
                <span>Bubur (Rp 6.000)</span>
            </div>
        </label>
    `;
    
    // Populate protein options from menu data
    const proteinContainer = document.getElementById('protein-options');
    let proteinHTML = '';
    
    // Get protein items from menu data
    const sapiItems = menuData['Olahan Sapi'] || [];
    const ayamItems = menuData['Olahan Ayam'] || [];
    const seafoodItems = menuData['Seafood'] || [];
    
    // Add Sapi options
    sapiItems.forEach((item, index) => {
        proteinHTML += `
            <label class="checkbox-item">
                <input type="checkbox" name="protein" value="${item.nama_menu}" data-price="${item.harga}" data-category="Olahan Sapi">
                <span>${item.nama_menu} (Rp ${parseInt(item.harga).toLocaleString('id-ID')})</span>
            </label>
        `;
    });
    
    // Add Ayam options
    ayamItems.forEach((item, index) => {
        proteinHTML += `
            <label class="checkbox-item">
                <input type="checkbox" name="protein" value="${item.nama_menu}" data-price="${item.harga}" data-category="Olahan Ayam">
                <span>${item.nama_menu} (Rp ${parseInt(item.harga).toLocaleString('id-ID')})</span>
            </label>
        `;
    });
    
    // Add Seafood options
    seafoodItems.forEach((item, index) => {
        proteinHTML += `
            <label class="checkbox-item">
                <input type="checkbox" name="protein" value="${item.nama_menu}" data-price="${item.harga}" data-category="Seafood">
                <span>${item.nama_menu} (Rp ${parseInt(item.harga).toLocaleString('id-ID')})</span>
            </label>
        `;
    });
    
    proteinContainer.innerHTML = proteinHTML;
    
    // Populate vegetable options
    const vegContainer = document.getElementById('vegetable-options');
    const pendampingItems = menuData['Pendamping'] || [];
    const kailiItems = menuData['Khas Kaili'] || [];
    
    let vegHTML = '';
    
    // Add Pendamping options
    pendampingItems.forEach(item => {
        vegHTML += `
            <label class="checkbox-item">
                <input type="checkbox" name="vegetable" value="${item.nama_menu}" data-price="${item.harga}">
                <span>${item.nama_menu} (Rp ${parseInt(item.harga).toLocaleString('id-ID')})</span>
            </label>
        `;
    });
    
    // Add Kaili options
    kailiItems.forEach(item => {
        vegHTML += `
            <label class="checkbox-item">
                <input type="checkbox" name="vegetable" value="${item.nama_menu}" data-price="${item.harga}">
                <span>${item.nama_menu} (Rp ${parseInt(item.harga).toLocaleString('id-ID')})</span>
            </label>
        `;
    });
    
    vegContainer.innerHTML = vegHTML;
    
    // Form submission
    const form = document.getElementById('custom-order-form');
    form.addEventListener('submit', handleCustomOrderSubmit);
}

// Update spicy level display
function updateSpicyLevel(value) {
    const label = document.getElementById('spicy-label');
    const icons = document.getElementById('spicy-icons');
    const level = parseInt(value);
    
    const spicyLabels = ['Tidak Pedas', 'Tidak Pedas', 'Sedang', 'Pedas', 'Pedas', 'Sangat Pedas'];
    label.textContent = spicyLabels[level];
    
    // Update icon colors
    const iconColors = ['#27AE60', '#27AE60', '#F1C40F', '#E67E22', '#E74C3C', '#8B0000'];
    
    let pepperHtml = '';
    for (let i = 0; i <= level; i++) {
        if (i === 0) {
            pepperHtml += '<i class="fas fa-snowflake" style="color: #3498DB;"></i> ';
        } else {
            pepperHtml += '<i class="fas fa-pepper-hot" style="color: ' + iconColors[i] + ';"></i> ';
        }
    }
    icons.innerHTML = pepperHtml;
}

// Handle custom order form submission
async function handleCustomOrderSubmit(e) {
    e.preventDefault();
    
    // Get customer info
    const namaPelanggan = document.getElementById('customer-name').value.trim();
    const noTelepon = document.getElementById('customer-phone').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    
    if (!namaPelanggan) {
        alert('Silakan masukkan nama Anda!');
        return;
    }
    
    // Get Karbohydrat
    const carboRadio = document.querySelector('input[name="karbohidrat"]:checked');
    const carbo = {
        nama: carboRadio ? carboRadio.value : 'Nasi Putih',
        harga: parseInt(carboRadio ? carboRadio.dataset.price : 5000)
    };
    
    // Get selected proteins
    const selectedProteins = [];
    const proteinCheckboxes = document.querySelectorAll('input[name="protein"]:checked');
    proteinCheckboxes.forEach(cb => {
        selectedProteins.push({
            nama: cb.value,
            harga: parseInt(cb.dataset.price),
            kategori: cb.dataset.category
        });
    });
    
    // Get selected vegetables
    const selectedVegetables = [];
    const vegCheckboxes = document.querySelectorAll('input[name="vegetable"]:checked');
    vegCheckboxes.forEach(cb => {
        selectedVegetables.push({
            nama: cb.value,
            harga: parseInt(cb.dataset.price)
        });
    });
    
    // Get spicy level
    const spicyLevel = document.getElementById('spicy-level').value;
    const spicyLabels = ['Tidak Pedas', 'Tidak Pedas', 'Sedang', 'Pedas', 'Pedas', 'Sangat Pedas'];
    
    // Get notes
    const notes = document.getElementById('order-notes').value;
    
    // Validate
    if (selectedProteins.length === 0) {
        alert('Silakan pilih setidaknya satu jenis daging!');
        return;
    }
    
    // Calculate total price
    let totalHarga = carbo.harga;
    selectedProteins.forEach(p => totalHarga += p.harga);
    selectedVegetables.forEach(v => totalHarga += v.harga);
    
    // Build order data
    const orderData = {
        nama_pelanggan: namaPelanggan,
        no_telepon: noTelepon,
        email: email,
        detail_custom: {
            Karbohydrat: carbo,
            proteins: selectedProteins,
            vegetables: selectedVegetables,
            level_pedas: spicyLabels[spicyLevel],
            notes: notes
        },
        total_harga: totalHarga,
        catatan: notes
    };
    
    try {
        // Send to backend API
        const response = await fetch(`${API_BASE_URL}/order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert(`Pesanan berhasil dibuat!\n\nNomor Pesanan: #${result.order_id}\nTotal: Rp ${totalHarga.toLocaleString('id-ID')}\n\nKami akan menghubungi Anda untuk konfirmasi.`);
            
            // Reset form
            document.getElementById('custom-order-form').reset();
            updateSpicyLevel(2);
        } else {
            alert('Gagal membuat pesanan: ' + result.message);
        }
    } catch (error) {
        console.error('Error creating order:', error);
        alert('Gagal terhubung ke server. Pastikan backend sedang berjalan.');
    }
}

// ========================================
// CART FUNCTIONALITY
// ========================================
function addToCart(id, name, price, category) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id,
            name,
            price,
            category,
            quantity: 1
        });
    }
    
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
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Render cart items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang Anda kosong</p>';
        cartTotal.textContent = 'Rp 0';
        return;
    }
    
    const html = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-details">${item.category || ''}</div>
                <div class="cart-item-price">Rp ${parseInt(item.price).toLocaleString('id-ID')}</div>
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
    `).join('');
    
    cartItemsContainer.innerHTML = html;
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = 'Rp ' + total.toLocaleString('id-ID');
}

function toggleCart(forceOpen = false) {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (forceOpen) {
        sidebar.classList.add('active');
        overlay.classList.add('active');
    } else {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

async function checkout() {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }
    
    const namaPelanggan = prompt('Masukkan nama Anda:');
    if (!namaPelanggan) return;
    
    const noTelepon = prompt('Masukkan nomor telepon Anda (opsional):');
    const email = prompt('Masukkan email Anda (opsional):');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderData = {
        nama_pelanggan: namaPelanggan,
        no_telepon: noTelepon || '',
        email: email || '',
        detail_custom: {
            items: cart.map(item => ({
                nama: item.name,
                harga: item.price,
                quantity: item.quantity,
                kategori: item.category
            }))
        },
        total_harga: total,
        catatan: 'Pesanan dari keranjang'
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert(`Terima kasih! Pesanan Anda telah dibuat.\n\nNomor Pesanan: #${result.order_id}\nTotal: Rp ${total.toLocaleString('id-ID')}\n\nKami akan menghubungi Anda untuk konfirmasi.`);
            
            // Clear cart
            cart = [];
            renderCart();
            toggleCart();
        } else {
            alert('Gagal membuat pesanan: ' + result.message);
        }
    } catch (error) {
        console.error('Error creating order:', error);
        alert('Gagal terhubung ke server. Pastikan backend sedang berjalan.');
    }
}

// ========================================
// CHATBOT FUNCTIONALITY
// ========================================
function toggleChatbot() {
    const container = document.getElementById('chatbot-container');
    container.classList.toggle('active');
}

function handleChatKeyPress(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    input.value = '';
    
    // Show loading state
    const messagesContainer = document.getElementById('chatbot-messages');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'bot-message';
    loadingDiv.id = 'loading-message';
    loadingDiv.innerHTML = `
        <i class="fas fa-robot"></i>
        <p>Mengetik...</p>
    `;
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Build menu context for the AI
    let menuContext = '';
    for (const [category, items] of Object.entries(menuData)) {
        menuContext += `${category}:\n`;
        items.forEach(item => {
            menuContext += `- ${item.nama_menu}: Rp ${parseInt(item.harga).toLocaleString('id-ID')} - ${item.deskripsi || ''}\n`;
        });
        menuContext += '\n';
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                menuContext: menuContext
            })
        });
        
        const result = await response.json();
        
        // Remove loading message
        const loadingMsg = document.getElementById('loading-message');
        if (loadingMsg) loadingMsg.remove();
        
        if (result.success) {
            addMessage(result.response, 'bot');
        } else {
            addMessage('Maaf, saya sedang mengalami masalah. Silakan coba lagi.', 'bot');
        }
    } catch (error) {
        console.error('Chatbot error:', error);
        
        // Remove loading message
        const loadingMsg = document.getElementById('loading-message');
        if (loadingMsg) loadingMsg.remove();
        
        // Fallback responses
        const fallbackResponses = [
            'Maaf, saya sedang tidak dapat terhubung ke server. Namun, saya dengan senang hati membantu Anda memilih menu! Anda bisa langsung melihat menu di atas.',
            'Sepertinya ada masalah dengan koneksi. Jangan khawatir! Saya tetap siap membantu. Silakan beri tahu Anda menyukai makanan apa.',
            'Maaf, server AI sedang tidak tersedia. Anda bisa melihat menu kami di bagian atas.'
        ];
        
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        addMessage(randomResponse, 'bot');
    }
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    
    const icon = sender === 'user' ? '' : '<i class="fas fa-robot"></i>';
    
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
        behavior: 'smooth'
    });
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Initialize spicy level on load
updateSpicyLevel(2);
