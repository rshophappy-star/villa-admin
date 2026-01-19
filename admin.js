// Admin Login System
class AdminAuth {
    constructor() {
        this.isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true';
        this.init();
    }

    init() {
        // Cek jika di halaman login
        if (window.location.pathname.includes('login.html')) {
            this.initLogin();
        } else if (window.location.pathname.includes('dashboard.html')) {
            this.protectDashboard();
            this.initDashboard();
        }
    }

    initLogin() {
        const loginForm = document.getElementById('loginForm');
        const messageDiv = document.getElementById('loginMessage');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                
                // Simple authentication (untuk demo)
                // Di production, gunakan autentikasi yang lebih aman
                if (username === 'admin' && password === 'admin123') {
                    this.loginSuccess();
                } else {
                    this.showMessage('Username atau password salah!', 'error');
                }
            });
        }

        // Auto-redirect jika sudah login
        if (this.isAuthenticated) {
            window.location.href = 'dashboard.html';
        }
    }

    loginSuccess() {
        localStorage.setItem('adminAuthenticated', 'true');
        this.isAuthenticated = true;
        
        this.showMessage('Login berhasil! Mengalihkan...', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }

    showMessage(message, type) {
        const messageDiv = document.getElementById('loginMessage');
        if (messageDiv) {
            messageDiv.textContent = message;
            messageDiv.className = `message ${type}`;
            messageDiv.style.display = 'block';
            
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 3000);
        }
    }

    protectDashboard() {
        if (!this.isAuthenticated) {
            window.location.href = 'login.html';
        }
    }

    initDashboard() {
        this.initLogout();
        this.initNavigation();
        this.initMenuToggle();
    }

    initLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('adminAuthenticated');
                window.location.href = 'login.html';
            });
        }
    }

    initNavigation() {
        const navLinks = document.querySelectorAll('.sidebar-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Show corresponding page
                const pageId = link.getAttribute('data-page');
                this.showPage(pageId);
            });
        });
    }

    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show selected page
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            
            // Update page title
            const pageTitle = document.querySelector('.main-content h1');
            if (pageTitle) {
                const titles = {
                    'dashboard': 'Dashboard Admin',
                    'content': 'Kelola Konten',
                    'users': 'Kelola Pengguna',
                    'settings': 'Pengaturan Sistem'
                };
                pageTitle.textContent = titles[pageId] || 'Dashboard Admin';
            }
        }
    }

    initMenuToggle() {
        const menuToggle = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        
        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }
    }

    // Simulate data loading
    loadStats() {
        // This would normally fetch from an API
        console.log('Loading dashboard stats...');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const adminAuth = new AdminAuth();
    
    // Initialize any dashboard functionality
    if (window.location.pathname.includes('dashboard.html')) {
        // Simulate loading data
        setTimeout(() => {
            adminAuth.loadStats();
        }, 1000);
        
        // Add interactivity to action buttons
        document.querySelectorAll('.btn-action').forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.classList.contains('edit') ? 'edit' : 'delete';
                const row = this.closest('tr');
                const itemName = row.querySelector('td:first-child').textContent;
                
                if (action === 'delete') {
                    if (confirm(`Apakah Anda yakin ingin menghapus "${itemName}"?`)) {
                        row.style.opacity = '0.5';
                        setTimeout(() => {
                            row.remove();
                            alert(`${itemName} telah dihapus`);
                        }, 300);
                    }
                } else {
                    alert(`Mengedit: ${itemName}`);
                }
            });
        });
        
        // Settings form submission
        const settingsForm = document.querySelector('.settings-form');
        if (settingsForm) {
            settingsForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Pengaturan berhasil disimpan!');
            });
        }
    }
});

// Handle form submissions
document.addEventListener('submit', function(e) {
    if (e.target.matches('.login-form, .settings-form')) {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            if (e.target.matches('.login-form')) {
                // Login handled by AdminAuth class
                return;
            }
        }, 1500);
    }
});