// Base URL terpusat (sesuai Modul 6 Bab 1.1)
// Jika nanti backend pindah ke server production, cukup ubah satu baris ini.
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Penanganan global jika token kedaluwarsa atau tidak valid (401)
function handleExpiredSession() {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    alert('Sesi kamu telah berakhir, silakan login kembali.');
    window.location.href = 'login.html';
}

// Fungsi fetch terpusat (sesuai Modul 6 Bab 1.2)
async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const headers = {
        Accept: 'application/json',
        ...options.headers,
    };

    // Jangan set Content-Type manual jika mengirim FormData (upload file)
    if (!(options.body instanceof FormData) && options.body) {
        headers['Content-Type'] = 'application/json';
    }

    // Otomatis tempel token JWT jika tersedia
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    // Deteksi global token kedaluwarsa / tidak valid
    if (response.status === 401) {
        handleExpiredSession();
        throw new Error('Sesi berakhir, silakan login ulang.');
    }

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const error = new Error(errorBody?.message || 'Terjadi kesalahan pada server');
        error.status = response.status;
        error.body = errorBody;
        throw error;
    }

    if (response.status === 204) return null;
    return response.json();
}