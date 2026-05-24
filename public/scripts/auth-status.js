const SB_URL = 'https://jkdxxmffhazrgndaguhp.supabase.co';
const SB_KEY = 'sb_publishable_2_fBWfxFd0mDo1pA3Qn8jw_fBdDE0sM';

if (!window.sbClient) {
    if (window.supabase) {
        window.sbClient = window.supabase.createClient(SB_URL, SB_KEY);
    } else {
        console.error('Supabase library not loaded!');
    }
}

async function updateAuthHeader() {
    const authBtnContainer = document.getElementById('auth-btn-container');
    if (!authBtnContainer) return;

    if (!window.sbClient) return;

    try {
        const { data: { user }, error } = await window.sbClient.auth.getUser();
        if (error) {
            console.error('Supabase auth error:', error);
            await window.sbClient.auth.signOut();
            
        } else if (user) {
            if (user.email === 'admin131@gmail.com' || user.email === 'admin131.gmail.com') {
                const leftNav = document.querySelectorAll('.nav-menu')[0];
                if (leftNav && !document.getElementById('admin-nav-link')) {
                    const li = document.createElement('li');
                    li.id = 'admin-nav-link';
                    li.innerHTML = '<a href="/admin">Админ-панель</a>';
                    leftNav.appendChild(li);
                }
            }

            authBtnContainer.innerHTML = `
                <a href="/profile" class="profile-link-text" style="font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Профиль</a>
            `;
        } else {
            authBtnContainer.innerHTML = `
                <a href="/auth" class="btn-main">Войти</a>
            `;
        }

        authBtnContainer.classList.remove('auth-btn-loading');
    } catch (e) {
        console.error('Auth check failed:', e);
        authBtnContainer.classList.remove('auth-btn-loading');
    }
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('perfection_cart')) || [];
    const count = cart.length;

    const cartLinks = document.querySelectorAll('a[href="/cart"]');
    cartLinks.forEach(link => {

        const existingBadge = link.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }

        if (count > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.innerText = count;
            link.appendChild(badge);
        }
    });
}


const originalSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
    originalSetItem.apply(this, arguments);
    if (key === 'perfection_cart') {
        updateCartBadge();
    }
};

const originalRemoveItem = localStorage.removeItem;
localStorage.removeItem = function(key) {
    originalRemoveItem.apply(this, arguments);
    if (key === 'perfection_cart') {
        updateCartBadge();
    }
};


window.addEventListener('storage', (e) => {
    if (e.key === 'perfection_cart') {
        updateCartBadge();
    }
});


window.updateCartBadge = updateCartBadge;

document.addEventListener('DOMContentLoaded', () => {
    updateAuthHeader();
    updateCartBadge();
});

