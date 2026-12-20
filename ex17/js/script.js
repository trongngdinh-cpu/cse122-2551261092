const form = document.getElementById('register-form');
const { fullname, email, password, confirm } = form.elements;
const emailPattern = /^[\w+-]+(\.[\w+-]+)*@([a-z\d]+(-[a-z\d]+)*\.)+[a-z]{2,}$/i;

const checkFullname = () => {
    const length = fullname.value.trim().length;
    if (length === 0) return 'Họ và tên không được để trống';
    if (length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
    return '';
};

const checkEmail = () => {
    const value = email.value.trim();
    if (value === '') return 'Email không được để trống';
    if (!value.includes('@')) return 'Email không hợp lệ (thiếu @)';
    if (!value.split('@')[1].includes('.')) return 'Email không hợp lệ (thiếu tên miền)';
    if (!emailPattern.test(value)) return 'Email không đúng định dạng';
    return '';
};

const checkPassword = () => {
    if (password.value === '') return 'Mật khẩu không được để trống';
    if (password.value.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
    return '';
};

const checkConfirm = () => {
    if (confirm.value === '') return 'Vui lòng nhập lại mật khẩu';
    if (confirm.value !== password.value) return 'Mật khẩu xác nhận không khớp';
    return '';
};

const showResult = (input, error) => {
    const message = document.getElementById(`${input.id}-message`);
    const state = error ? 'loi' : 'ok';
    input.className = state;
    input.setAttribute('aria-invalid', error !== '');
    message.className = `tb ${state}`;
    message.textContent = error ? `✗ ${error}` : '✓ Hợp lệ';
};

const validateFullname = () => showResult(fullname, checkFullname());
const validateEmail = () => showResult(email, checkEmail());
const validatePassword = () => showResult(password, checkPassword());
const validateConfirm = () => showResult(confirm, checkConfirm());

fullname.addEventListener('input', validateFullname);
email.addEventListener('input', validateEmail);
confirm.addEventListener('input', validateConfirm);
password.addEventListener('input', () => {
    validatePassword();
    if (confirm.className) validateConfirm();
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    validateFullname();
    validateEmail();
    validatePassword();
    validateConfirm();
});
