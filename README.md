# FlipPlay — Demo Modul 6

Aplikasi katalog media (film & serial) dengan pemisahan backend **Laravel REST API** (`flipplay-api`) dan frontend **HTML, Tailwind CSS, & Vanilla JavaScript** (`flipplay-frontend`), dilengkapi autentikasi **JWT** dan pembatasan akses berbasis **role** (`user` & `creator`).

---

## Fitur Utama

* **Autentikasi JWT:** Register, login, dan logout dengan penyimpanan token di `localStorage`.
* **Role-Based Access Control (RBAC):**
  * `user`: Melihat katalog media dan mengelola koleksi.
  * `creator`: Mengakses halaman **Creator Studio** (`creator.html`) untuk CRUD media beserta unggah poster.
* **Katalog Media Publik:** Menampilkan daftar film dan serial dari API Laravel.
* **Upload Poster via `FormData`:** Mendukung tambah data (`POST`) dan edit data (`POST` + `_method=PATCH` method spoofing Laravel).
* **Validasi Per Field (`422`):** Menampilkan pesan error validasi tepat di bawah masing-masing kolom input.

---

## Struktur Proyek

```text
flipplay-api/         # Backend Laravel (REST API + JWT + MySQL)
flipplay-frontend/    # Frontend statis
├── index.html        # Halaman katalog media & navigasi berbasis role
├── login.html        # Halaman login
├── register.html     # Halaman daftar akun baru
├── creator.html      # Halaman Creator Studio (khusus role creator)
├── js/
│   └── api.js        # Helper apiFetch terpusat (Base URL, Header, Token)
├── README.md
├── API_DOCS.md
└── FlipPlay_API.postman_collection.json
```

---

## Prasyarat

* **PHP** & **Composer**
* **XAMPP** (Apache & MySQL di port `3306`)
* **VS Code** dengan ekstensi **Live Server**

---

## Cara Menjalankan

### 1. Backend (`flipplay-api`)

1. Nyalakan **Apache** dan **MySQL** di **XAMPP Control Panel**.
2. Buka `http://localhost/phpmyadmin` dan pastikan database **`flipplay_db`** sudah dibuat.
3. Masuk ke folder `flipplay-api`, salin `.env.example` menjadi `.env`, lalu sesuaikan konfigurasi database:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=flipplay_db
   DB_USERNAME=root
   DB_PASSWORD=
   ```
4. Jalankan migrasi dan symlink storage (cukup sekali):
   ```bash
   php artisan migrate --seed
   php artisan storage:link
   ```
5. Jalankan server Laravel:
   ```bash
   php artisan serve
   ```
   Backend berjalan di `http://127.0.0.1:8000`.

### 2. Frontend (`flipplay-frontend`)

1. Buka folder `flipplay-frontend` di **VS Code**.
2. Pastikan base URL di `js/api.js` mengarah ke `http://127.0.0.1:8000/api`.
3. Klik kanan **`index.html`** → pilih **Open with Live Server**.
   Frontend berjalan di `http://127.0.0.1:5500`.

---

## Akun Demo

Berikut akun demo yang dapat digunakan untuk menguji perbedaan hak akses **`creator`** dan **`user`**:

| Role | Email | Password | Keterangan |
| :--- | :--- | :--- | :--- |
| **`creator`** | `rosyana@gmail.com` | *(password yang didaftarkan)* | Dapat mengakses **Creator Studio** untuk tambah, edit, dan hapus media |
| **`user`** | `userdemo@gmail.com` | `password123` | Hanya dapat melihat katalog & mengelola koleksi (menu Creator Studio tersembunyi) |

> **Catatan:** Secara default, akun baru yang mendaftar melalui `register.html` akan mendapatkan role **`user`**. Jika ingin mengubah role sebuah akun menjadi **`creator`**, buka **phpMyAdmin** → database `flipplay_db` → tabel `users` → klik **Edit** pada baris akun tersebut → ubah kolom `role` menjadi **`creator`** → klik **Go**. Setelah itu **Logout** lalu **Login** kembali di frontend agar `userRole` di `localStorage` terbarui.

---

## Dokumentasi API & Postman

* Daftar lengkap endpoint API dapat dilihat di file **`API_DOCS.md`**.
* Pengujian API dapat dilakukan dengan mengimpor file **`FlipPlay_API.postman_collection.json`** ke **Postman**.