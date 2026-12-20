// Lời chào theo giờ thực tế của máy tính
function layLoiChao(gio) {
    if (gio < 12) return "Chào buổi sáng!";
    if (gio < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
}

document.getElementById("loi-chao").textContent = layLoiChao(new Date().getHours());
