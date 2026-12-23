const toggle = document.querySelector('.cong-gat');
const modeText = document.querySelector('#mode-name');

toggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('toi');
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Tắt chế độ tối' : 'Bật chế độ tối');
    modeText.textContent = isDark ? 'TỐI' : 'SÁNG';
});
