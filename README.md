# Cendana Catering - Full Stack Application

Aplikasi web catering Full-Stack dengan Node.js, Express, MySQL, dan integrasi AI Chatbot (Ollama).

## Struktur Folder

```
Cendana_Catering/
├── backend/
│   ├── database.sql    # Schema database MySQL
│   ├── package.json    # Dependencies Node.js
│   └── server.js       # Express server
├── public/
│   ├── index.html      # Halaman utama frontend
│   ├── style.css       # Styling CSS
│   └── app.js          # JavaScript frontend
└── README.md           # File ini
```

## Instalasi dan Menjalankan Aplikasi

### 1. Persiapan Database MySQL

1. Pastikan MySQL sudah terinstall di komputer Anda
2. Buka MySQL (menggunakan MySQL Workbench, phpMyAdmin, atau command line)
3. Import file `database.sql`:
   
```
bash
   mysql -u root -p < backend/database.sql
   
```
   Atau copy isi file `database.sql` dan jalankan di MySQL Workbench

### 2. Setup Backend (Node.js)

Buka terminal di folder `backend`:

```
bash
cd backend
npm install
```

Edit konfigurasi database di `server.js` jika diperlukan:
```
javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',         // Username MySQL Anda
    password: '',          // Password MySQL Anda
    database: 'cendana_catering'
});
```

Jalankan server:
```
bash
npm start
```

Server akan berjalan di `http://localhost:3000`

### 3. Setup Ollama (untuk Chatbot AI)

1. Install Ollama dari https://ollama.com
2. Pull model llama3:
   
```
bash
   ollama pull llama3
   
```
3. Jalankan Ollama di background

### 4. Menjalankan Frontend

Buka file `public/index.html` di browser:
- Cara 1: Buka langsung file HTML di browser
- Cara 2: Gunakan live server (VS Code extension)
- Cara 3: Buat file index.html di root yang mengarahkan ke public/

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/menus` | Get semua menu |
| GET | `/api/menus/:kategori` | Get menu per kategori |
| POST | `/api/order` | Buat pesanan baru |
| GET | `/api/orders` | Get semua pesanan |
| GET | `/api/orders/:id` | Get pesanan by ID |
| PUT | `/api/orders/:id/status` | Update status pesanan |
| POST | `/api/chat` | Chat dengan AI (Ollama) |
| GET | `/api/health` | Health check |

## Cara Menggunakan

1. **Melihat Menu**: Klik tab kategori untuk melihat menu
2. **Custom Order**: Isi form, pilih Karbohydrat, Protein, Sayur, level pedas
3. **Keranjang**: Klik ikon keranjang untuk melihat pesanan
4. **Checkout**: Klik "Pesan Sekarang" untuksubmit pesanan
5. **Chatbot**: Klik ikon chat di右下角 untuk berbicara dengan AI

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **AI**: Ollama (Local LLM)
