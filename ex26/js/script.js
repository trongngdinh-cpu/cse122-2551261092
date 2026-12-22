const form = document.querySelector('#frmClb');
const result = document.querySelector('#ketQua');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    const name = form.hoTen.value.trim();
    const studentId = form.maSv.value.trim();
    const className = form.lop.value;
    const skill = form.kn.value;
    result.textContent = `Đăng ký thành công: ${name} (${studentId} – ${className}) | Kỹ năng: ${skill}`;
    result.classList.remove('d-none');
});

form.addEventListener('reset', () => {
    result.classList.add('d-none');
});
