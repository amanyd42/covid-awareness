// frontend/js/api.js
const API_BASE = 'http://localhost:5000/api';

const api = {
    async get(endpoint) {
        try {
            const res = await fetch(`${API_BASE}${endpoint}`);
            return await res.json();
        } catch (err) {
            console.error('API GET error:', err);
            return { success: false, message: 'Could not connect to server.' };
        }
    },
    async post(endpoint, data) {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;
            const res = await fetch(`${API_BASE}${endpoint}`, {
                method: 'POST',
                headers,
                body: JSON.stringify(data)
            });
            return await res.json();
        } catch (err) {
            console.error('API POST error:', err);
            return { success: false, message: 'Could not connect to server.' };
        }
    }
};

function formatNumber(n) {
    if (!n && n !== 0) return '—';
    if (n >= 10000000) return (n / 10000000).toFixed(1) + ' Cr';
    if (n >= 100000) return (n / 100000).toFixed(1) + ' L';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toLocaleString();
}

function showAlert(id, msg, type = 'success') {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.className = `alert alert-${type}`;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 5000);
}

function updateNavAuth() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const navAuth = document.getElementById('navAuth');
    if (!navAuth) return;
    if (user) {
        navAuth.innerHTML = `
            <span style="font-size:0.88rem;color:var(--text-muted)">👋 ${user.name.split(' ')[0]}</span>
            <button onclick="logout()" class="btn-nav-outline" style="cursor:pointer;border:none;background:none;color:var(--primary);font-weight:600">Logout</button>`;
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/index.html';
}

function toggleMenu() {
    const links = document.querySelector('.nav-links');
    if (links) links.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', updateNavAuth);
