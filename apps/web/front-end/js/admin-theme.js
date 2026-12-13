// =============================================
// ADMIN — TEMA CLARO/ESCURO
// Default: escuro (o admin.css já é dark por padrão)
// Toggle adiciona body.light-mode
// Preferência independente do site: chave 'voyage-admin-theme'
// =============================================

(function () {
    const STORAGE_KEY = 'voyage-admin-theme';
    const CLASS = 'light-mode';

    function applyTheme(theme) {
        const body = document.body;
        if (!body) return;
        if (theme === 'light') {
            body.classList.add(CLASS);
        } else {
            body.classList.remove(CLASS);
        }
        updateIcon(theme);
    }

    function updateIcon(theme) {
        const icon = document.getElementById('adminThemeIcon');
        if (!icon) return;
        if (theme === 'light') {
            icon.className = 'bi bi-sun-fill';
        } else {
            icon.className = 'bi bi-moon-stars-fill';
        }
        const btn = document.getElementById('adminThemeToggle');
        if (btn) {
            btn.setAttribute('aria-label',
                theme === 'light'
                    ? 'Mudar para tema escuro'
                    : 'Mudar para tema claro');
        }
    }

    window.toggleAdminTheme = function () {
        const isLight = document.body.classList.contains(CLASS);
        const next = isLight ? 'dark' : 'light';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
    };

    // Aplica tema salvo (default: dark) ao carregar
    document.addEventListener('DOMContentLoaded', function () {
        const saved = localStorage.getItem(STORAGE_KEY);
        applyTheme(saved === 'light' ? 'light' : 'dark');
    });
})();