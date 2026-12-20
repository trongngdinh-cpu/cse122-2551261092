// Lời chào theo giờ thực tế của máy tính
function layLoiChao(gio) {
    if (gio < 12) return "Chào buổi sáng!";
    if (gio < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
}

document.getElementById("loi-chao").textContent = layLoiChao(new Date().getHours());

// In tờ lịch theo ngày, tháng, năm đã nhập
const formLich = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const toLich = document.getElementById("ket-qua");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

formLich.addEventListener("submit", (event) => {
    event.preventDefault();

    const ngay = Number(oNgay.value);
    const thang = Number(oThang.value);
    const nam = Number(oNam.value);
    // Tháng trong Date đếm từ 0 nên phải trừ 1
    const ngayThang = new Date(nam, thang - 1, ngay);

    // Ngày không có thật (như 31/2) bị Date tự đẩy sang tháng sau
    if (ngayThang.getDate() !== ngay) {
        oNgay.setCustomValidity(`Tháng ${thang}/${nam} không có ngày ${ngay}.`);
        oNgay.reportValidity();
        return;
    }

    toLich.querySelector(".nam").textContent = nam;
    toLich.querySelector(".thang").textContent = `Tháng ${thang}`;
    toLich.querySelector(".ngay").textContent = ngay;
    toLich.querySelector(".thu").textContent = dinhDangThu.format(ngayThang);
});

// Xóa lỗi cũ khi người dùng sửa, nếu không form sẽ bị chặn mãi
formLich.addEventListener("input", () => oNgay.setCustomValidity(""));
