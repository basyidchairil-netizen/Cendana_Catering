/* ========================================
   CENDANA CATERING - BACKEND SERVER
   Node.js + Express + MongoDB (Mongoose)
   ======================================== */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// ========================================
// MIDDLEWARE
// ========================================
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ========================================
// MONGOOSE CONNECTION
// ========================================
const MONGO_URI = 'mongodb://127.0.0.1:27017/cendana_catering';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB: cendana_catering'))
    .catch(err => console.error('MongoDB connection error:', err));

// ========================================
// MONGOOSE SCHEMAS
// ========================================

// Menu Schema
const menuSchema = new mongoose.Schema({
    kategori: { type: String, required: true },
    nama_menu: { type: String, required: true },
    harga: { type: Number, required: true },
    deskripsi: { type: String, default: '' },
    is_available: { type: Boolean, default: true }
}, { timestamps: true });

const Menu = mongoose.model('Menu', menuSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
    nama_pelanggan: { type: String, required: true },
    no_telepon: { type: String, default: '' },
    email: { type: String, default: '' },
    pilihan_menu: [{ 
        nama: String,
        harga: Number,
        quantity: Number,
        kategori: String
    }],
    custom_sayur: [{ type: String }],
    bumbu: { type: String, default: '' },
    total_harga: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['pending', 'confirmed', 'processing', 'completed', 'cancelled'],
        default: 'pending' 
    },
    catatan: { type: String, default: '' }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

// ========================================
// SEED DATA - Menu Khas Padang & Kaili
// ========================================
const seedMenus = async () => {
    try {
        const count = await Menu.countDocuments();
        if (count === 0) {
            console.log('Seeding menu data...');
            
            const menus = [
                // Olahan Sapi (Padang)
                { kategori: 'Olahan Sapi', nama_menu: 'Rendang', harga: 35000, deskripsi: 'Daging sapi yang dimasak dengan santan dan rempah khas Padang' },
                { kategori: 'Olahan Sapi', nama_menu: 'Dendeng Balado', harga: 32000, deskripsi: 'Irisan daging sapi tipis dengan sambal merah' },
                { kategori: 'Olahan Sapi', nama_menu: 'Dendeng Batokok', harga: 33000, deskripsi: 'Dendeng yang dipukul dan disajikan dengan sambal hijau' },
                { kategori: 'Olahan Sapi', nama_menu: 'Gulai Cincang', harga: 30000, deskripsi: 'Daging sapi cincang dalam kuah gulai yang kaya rempah' },
                { kategori: 'Olahan Sapi', nama_menu: 'Paru Goreng', harga: 25000, deskripsi: 'Paru sapi yang digoreng crispy dengan bumbu gurih' },
                
                // Olahan Ayam (Padang)
                { kategori: 'Olahan Ayam', nama_menu: 'Ayam Pop', harga: 28000, deskripsi: 'Ayam rebus dengan kuah kuning khas Padang' },
                { kategori: 'Olahan Ayam', nama_menu: 'Gulai Ayam', harga: 30000, deskripsi: 'Ayam dimasak dalam kuah gulai yang gurih' },
                { kategori: 'Olahan Ayam', nama_menu: 'Ayam Bakar', harga: 32000, deskripsi: 'Ayam bakar dengan Bumbu Rica khas Minang' },
                
                // Seafood (Padang)
                { kategori: 'Seafood', nama_menu: 'Ikan Asam Padeh', harga: 38000, deskripsi: 'Ikan dalam kuah asam pedas khas Minang' },
                
                // Khas Kaili (Sulteng)
                { kategori: 'Khas Kaili', nama_menu: 'Bubur Kaili', harga: 20000, deskripsi: 'Bubur tradisional khas Kaili Sulawesi Tengah' },
                { kategori: 'Khas Kaili', nama_menu: 'Uta Dada', harga: 25000, deskripsi: 'Ikan pari bakar dengan bumbu khusus' },
                { kategori: 'Khas Kaili', nama_menu: 'Penja', harga: 22000, deskripsi: 'Makanan tradisional khas Kaili' },
                { kategori: 'Khas Kaili', nama_menu: 'Duo', harga: 23000, deskripsi: 'Makanan khas pasangan dari Kaili' },
                { kategori: 'Khas Kaili', nama_menu: 'Ikan Palumara', harga: 35000, deskripsi: 'Ikan bakar dengan ikan segar dari Sulteng' },
                { kategori: 'Khas Kaili', nama_menu: 'Uta Kelo', harga: 18000, deskripsi: 'Sayur kelor khas Kaili yang menyehatkan' },
                
                // Pendamping
                { kategori: 'Pendamping', nama_menu: 'Gulai Nangka', harga: 15000, deskripsi: 'Sayur nangka muda dalam kuah gulai' },
                { kategori: 'Pendamping', nama_menu: 'Daun Singkong', harga: 12000, deskripsi: 'Sayur daun singkong yang lezat' },
                { kategori: 'Pendamping', nama_menu: 'Sambal Ijo', harga: 8000, deskripsi: 'Sambal hijau pedas khas Padang' },
                { kategori: 'Pendamping', nama_menu: 'Telur Dadar Padang', harga: 10000, deskripsi: 'Telur dadar tebal dengan campuran oncom' }
            ];
            
            await Menu.insertMany(menus);
            console.log('Menu data seeded successfully!');
        } else {
            console.log(`Menu already exists (${count} items)`);
        }
    } catch (error) {
        console.error('Error seeding menu data:', error);
    }
};

// Call seed function after connection
mongoose.connection.once('open', seedMenus);

// ========================================
// API ENDPOINTS
// ========================================

// GET /api/menus - Get all menus
app.get('/api/menus', async (req, res) => {
    try {
        const menus = await Menu.find({ is_available: true }).sort({ kategori: 1, nama_menu: 1 });
        
        // Group by category
        const menusByCategory = menus.reduce((acc, menu) => {
            if (!acc[menu.kategori]) {
                acc[menu.kategori] = [];
            }
            acc[menu.kategori].push({
                id: menu._id,
                nama_menu: menu.nama_menu,
                harga: menu.harga,
                deskripsi: menu.deskripsi
            });
            return acc;
        }, {});
        
        res.json({
            success: true,
            data: menusByCategory,
            total: menus.length
        });
    } catch (err) {
        console.error('Error fetching menus:', err.message);
        res.status(500).json({ 
            error: 'Failed to fetch menus',
            message: err.message 
        });
    }
});

// GET /api/menus/:category - Get menus by category
app.get('/api/menus/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const menus = await Menu.find({ 
            kategori: category, 
            is_available: true 
        });
        
        res.json({
            success: true,
            data: menus,
            category: category
        });
    } catch (err) {
        console.error('Error fetching menus:', err.message);
        res.status(500).json({ 
            error: 'Failed to fetch menus',
            message: err.message 
        });
    }
});

// POST /api/order - Create new order
app.post('/api/order', async (req, res) => {
    try {
        const { 
            nama_pelanggan, 
            no_telepon, 
            email, 
            pilihan_menu,
            custom_sayur,
            bumbu,
            total_harga, 
            catatan 
        } = req.body;

        // Validation
        if (!nama_pelanggan || !total_harga) {
            return res.status(400).json({
                error: 'Missing required fields',
                required: ['nama_pelanggan', 'total_harga']
            });
        }

        const newOrder = new Order({
            nama_pelanggan,
            no_telepon: no_telepon || '',
            email: email || '',
            pilihan_menu: pilihan_menu || [],
            custom_sayur: custom_sayur || [],
            bumbu: bumbu || '',
            total_harga,
            catatan: catatan || ''
        });

        const savedOrder = await newOrder.save();

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order_id: savedOrder._id
        });
    } catch (err) {
        console.error('Error creating order:', err.message);
        res.status(500).json({ 
            error: 'Failed to create order',
            message: err.message 
        });
    }
});

// GET /api/orders - Get all orders
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            data: orders,
            total: orders.length
        });
    } catch (err) {
        console.error('Error fetching orders:', err.message);
        res.status(500).json({ 
            error: 'Failed to fetch orders',
            message: err.message 
        });
    }
});

// GET /api/orders/:id - Get order by ID
app.get('/api/orders/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findById(id);
        
        if (!order) {
            return res.status(404).json({
                error: 'Order not found',
                order_id: id
            });
        }
        
        res.json({
            success: true,
            data: order
        });
    } catch (err) {
        console.error('Error fetching order:', err.message);
        res.status(500).json({ 
            error: 'Failed to fetch order',
            message: err.message 
        });
    }
});

// PUT /api/orders/:id/status - Update order status
app.put('/api/orders/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['pending', 'confirmed', 'processing', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                error: 'Invalid status',
                valid_statuses: validStatuses
            });
        }

        const order = await Order.findByIdAndUpdate(
            id,
            { status: status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                error: 'Order not found',
                order_id: id
            });
        }

        res.json({
            success: true,
            message: 'Order status updated',
            order_id: id,
            new_status: status
        });
    } catch (err) {
        console.error('Error updating order:', err.message);
        res.status(500).json({ 
            error: 'Failed to update order',
            message: err.message 
        });
    }
});

// ========================================
// OLLAMA CHATBOT PROXY (TETAP SAMA)
// ========================================
app.post('/api/chat', async (req, res) => {
    const { message, menuContext } = req.body;

    if (!message) {
        return res.status(400).json({
            error: 'Message is required'
        });
    }

    // Build prompt with menu context
    const systemPrompt = `Anda adalah asisten catering bernama "Cendana" yang ramah dan membantu. 

Profil Anda:
- Anda adalah asisten catering Cendana Catering
- Anda membantu pelanggan memilih menu berdasarkan selera mereka
- Anda memiliki pengetahuan tentang masakan khas Padang dan Kaili
- Anda selalu ramah, helpful, dan antusias dalam membantu
- Berikan rekomendasi yang sesuai dengan preferensi customer

${menuContext ? `Menu yang tersedia:\n${menuContext}` : 'Tidak ada informasi menu tersedia.'}

Instruksi:
- Jika ada yang tidak Anda ketahui, katakan dengan jujur
- Jawab dalam bahasa Indonesia yang baik dan benar
- Jaga respons Anda tetap singkat dan informative (maksimal 2-3 paragraf)
- Jangan pernah mengatakan Anda tidak tahu menu jika ada dalam daftar`;

    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'llama3',
                prompt: `${systemPrompt}\n\nCustomer bertanya: ${message}`,
                stream: false
            })
        });

        if (!response.ok) {
            throw new Error(`Ollama error: ${response.status}`);
        }

        const data = await response.json();
        
        res.json({
            success: true,
            response: data.response
        });

    } catch (error) {
        console.error('Chatbot error:', error.message);
        
        // Fallback responses
        const fallbackResponses = [
            "Maaf, saya sedang tidak dapat terhubung ke server AI. Namun, saya dengan senang hati membantu Anda memilih menu! Silakan hubungi kami langsung.",
            "Sepertinya ada masalah dengan koneksi. Jangan khawatir! Saya tetap siap membantu. Silakan beri tahu Anda menyukai makanan apa.",
            "Maaf, server AI sedang tidak tersedia. Anda bisa melihat menu kami di bagian atas atau menghubungi kami langsung."
        ];
        
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        
        res.json({
            success: true,
            response: randomResponse,
            fallback: true
        });
    }
});

// ========================================
// HEALTH CHECK
// ========================================
app.get('/api/health', (req, res) => {
    const dbState = mongoose.connection.readyState;
    const states = {
        0: 'disconnected',
        1: 'connected',
        2: 'connecting',
        3: 'disconnecting'
    };
    
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        database: states[dbState] || 'unknown'
    });
});

// ========================================
// START SERVER
// ========================================
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║          CENDANA CATERING API SERVER                      ║
║          MongoDB + Express + Mongoose                     ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:${PORT}                ║
║  Database: MongoDB (cendana_catering)                     ║
║  API Endpoints:                                          ║
║    - GET  /api/menus        - Get all menus              ║
║    - GET  /api/menus/:category - Get menus by category   ║
║    - POST /api/order       - Create new order            ║
║    - GET  /api/orders     - Get all orders              ║
║    - GET  /api/orders/:id - Get order by ID             ║
║    - PUT  /api/orders/:id/status - Update order status   ║
║    - POST /api/chat       - Chat with AI (Ollama)        ║
╚═══════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;
