/**
 * script.js — main.html 전용 로직
 * 공통 기능(Bottom Nav, Sidebar, Logout)은 common.js에서 처리
 */
document.addEventListener('DOMContentLoaded', () => {
    const categories = document.querySelectorAll('.category-item');

    // 카테고리 필터 선택
    categories.forEach(category => {
        category.addEventListener('click', () => {
            categories.forEach(c => c.classList.remove('active'));
            category.classList.add('active');

            // 선택 시 미세 바운스 효과
            category.style.transform = 'scale(0.95)';
            setTimeout(() => { category.style.transform = 'scale(1)'; }, 100);
        });
    });

    // 게임 PLAY 버튼 인터랙션
    const playButtons = document.querySelectorAll('.btn-play');
    playButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const gameName = btn.parentElement.querySelector('.game-name').innerText;
            alert(`${gameName} 게임을 시작합니다!`);
        });
    });
});
