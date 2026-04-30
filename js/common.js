/**
 * common.js — ARENA 공통 UI 초기화
 * - Bottom Navigation 동적 렌더링 및 현재 페이지 active 처리
 * - Sidebar 토글 (해당 요소가 있는 페이지에서만 동작)
 * - 로그아웃 공통 처리
 */

// ──────────────────────────────────────────
// 1. Bottom Navigation 정의
// ──────────────────────────────────────────
const NAV_ITEMS = [
    {
        href: 'main.html',
        label: 'Home',
        icon: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`
    },
    {
        href: 'search.html',
        label: 'Search',
        icon: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>`
    },
    {
        href: 'stats.html',
        label: 'Stats',
        icon: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2v-4h-2v4H8V7h2v4h2V7h2v10z"/></svg>`
    },
    {
        href: 'profile.html',
        label: 'Profile',
        icon: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>`
    },
];

/**
 * Bottom Nav를 .bottom-nav 요소에 동적으로 렌더링.
 * 현재 파일명과 일치하는 항목에 active 클래스를 자동 부여.
 */
function renderBottomNav() {
    const navEl = document.querySelector('.bottom-nav');
    if (!navEl) return;

    // 현재 페이지 파일명 추출 (예: "main.html", "profile.html")
    const currentFile = window.location.pathname.split('/').pop() || 'main.html';

    navEl.innerHTML = NAV_ITEMS.map(item => {
        const isActive = item.href === currentFile ? ' active' : '';
        return `
            <a href="${item.href}" class="nav-item${isActive}">
                ${item.icon}
                <span>${item.label}</span>
            </a>`;
    }).join('');
}

// ──────────────────────────────────────────
// 2. Sidebar 토글 (main.html 등 사이드바가 있는 페이지에서만 동작)
// ──────────────────────────────────────────
function initSidebar() {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (!menuToggle || !sidebar || !overlay) return;

    const openSidebar = () => {
        overlay.style.display = 'block';
        // 렌더 사이클 이후 클래스 추가해야 트랜지션 동작
        requestAnimationFrame(() => {
            requestAnimationFrame(() => sidebar.classList.add('active'));
        });
    };

    const closeSidebar = () => {
        sidebar.classList.remove('active');
        resetMenuList();   // 사이드바 닫힐 때 menu-list도 초기화
        setTimeout(() => { overlay.style.display = 'none'; }, 300);
    };

    const toggleSidebar = () => {
        sidebar.classList.contains('active') ? closeSidebar() : openSidebar();
    };

    menuToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', closeSidebar);
}

// ──────────────────────────────────────────
// 3. 로그아웃 공통 처리
// ──────────────────────────────────────────
function initLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'login.html';
    });
}

// ──────────────────────────────────────────
// 4. Menu List 토글 (사이드바 내 메뉴 펼치기/접기)
// ──────────────────────────────────────────
function initMenuList() {
    const toggleBtn = document.getElementById('menu-list-toggle');
    const menuList  = document.getElementById('menu-list');

    if (!toggleBtn || !menuList) return;

    toggleBtn.addEventListener('click', () => {
        const isOpen = menuList.classList.contains('visible');
        menuList.classList.toggle('visible', !isOpen);
        toggleBtn.classList.toggle('open', !isOpen);
    });
}

/** sidebar가 닫힐 때 menu-list도 초기 상태(접힘)로 리셋 */
function resetMenuList() {
    const toggleBtn = document.getElementById('menu-list-toggle');
    const menuList  = document.getElementById('menu-list');
    menuList?.classList.remove('visible');
    toggleBtn?.classList.remove('open');
}

// ──────────────────────────────────────────
// 초기화 진입점
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderBottomNav();
    initSidebar();
    initLogout();
    initMenuList();
});
