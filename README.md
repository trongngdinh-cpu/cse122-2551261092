# CSE122 - Phát triển ứng dụng Web cơ bản

- Họ tên: Nguyễn Đình Trọng
- Mã sinh viên: 2551261092
- Lớp: CSE122-67TTNT02

## Cấu trúc

Mỗi bài nằm trong thư mục `exNN/` gồm `index.html`, `css/style.css`, `js/script.js` (nếu đề yêu cầu) và `images/` (nếu bài có ảnh). Ảnh chụp giao diện của từng bài nằm ở `screenshots/exNN.png`.

## Cài đặt và chạy

Không cần cài thư viện. ex25 đến ex30 tải Bootstrap 6.0.0-alpha.2 qua CDN nên cần có mạng.

```
git clone https://github.com/trongngdinh-cpu/cse122-2551261092.git
```

Mở `exNN/index.html` bằng trình duyệt, hoặc chạy `npm start` (cần Node.js) rồi vào `/exNN/`.

## Bài 25 - 30: Bootstrap 6

### ex25 - Trang du lịch với Navbar & Grid

Navbar co giãn bằng Drawer, khối Hero và lưới 12 cột với 3 thẻ địa danh cao bằng nhau.
Sử dụng: thu hẹp cửa sổ dưới 1024px, bấm nút ☰ để mở menu, bấm × để đóng.

![ex25](screenshots/ex25.png)

### ex26 - Form đăng ký CLB Lập trình Web

Card có tiêu đề màu, lưới biểu mẫu 2 cột, kiểm tra bằng `checkValidity()` và hiện kết quả trong `#ketQua`.
Sử dụng: điền form rồi bấm "Đăng ký ngay"; ô bỏ trống hoặc email sai sẽ bị báo lỗi; "Nhập lại" xoá form và ẩn thông báo.

![ex26](screenshots/ex26.png)

### ex27 - Card, Dialog & Accordion

Lưới 3 thẻ địa danh, hộp thoại Dialog đổi nội dung theo nút bấm, Accordion dựng trên `<details>`.
Sử dụng: bấm "Chi tiết" để mở hộp thoại, đóng bằng "Đóng", × hoặc Esc; bấm tiêu đề câu hỏi để mở mục, mục kia tự đóng.

![ex27](screenshots/ex27.png)

### ex28 - Carousel & Tabs

Carousel 3 ảnh có chú thích và Nav Pills chuyển 3 tab thông tin.
Sử dụng: bấm mũi tên hoặc chấm chỉ mục để chuyển ảnh; bấm các tab Giới thiệu, Lịch trình, Chi phí.

![ex28](screenshots/ex28.png)

### ex29 - Bảng dữ liệu sinh viên & Phân trang

Bảng sọc có đầu bảng tối, huy hiệu trạng thái và thanh phân trang.
Sử dụng: bấm trang 1, 2, 3 để đổi trang đang chọn; thu hẹp cửa sổ để thấy bảng cuộn ngang.

![ex29](screenshots/ex29.png)

### ex30 - Admin Dashboard

Thanh bên 230px, 4 thẻ chỉ số có thanh tiến độ và danh sách tiến độ theo chương.
Sử dụng: mở trang để xem; dưới 768px các thẻ xếp thành 1 cột.

![ex30](screenshots/ex30.png)

## Bài 01 - 24

- ex01 - ex11: HTML5 ngữ nghĩa, bảng, form, figure/figcaption.
- ex12 - ex17: JavaScript: in lịch tờ, đồng hồ số, thẻ từ mảng, máy tính bỏ túi, to-do list, kiểm tra form.
- ex18 - ex20: CSS3: bài viết 2 cột, trang Mũi Né, hiệu ứng ảnh bằng filter và SVG.
- ex21 - ex24: CSS3 nâng cao: Grid Areas, chế độ Sáng/Tối, thư viện ảnh Hover Zoom, bảng giá 3 gói.

Ảnh chụp các bài này nằm trong thư mục `screenshots/`.

## Nguồn ảnh

- ex18: [Sesbania javanica](https://commons.wikimedia.org/wiki/File:%E6%B2%BC%E7%94%9F%E7%94%B0%E8%8F%81_Sesbania_javanica_-%E9%A6%99%E6%B8%AF%E6%A2%85%E6%A8%B9%E5%9D%91%E5%85%AC%E5%9C%92_Mui_Shue_Hang_Park,_Hong_Kong-_%289213325435%29.jpg), tác giả 阿橋 HQ, giấy phép CC BY-SA 2.0.
- ex19: [Vietnam, Mui Ne sand dunes](https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne_sand_dunes.jpg), tác giả Vyacheslav Argenberg, giấy phép CC BY 4.0.
- ex21: Biểu tượng [Computer.svg](https://commons.wikimedia.org/wiki/File:Computer.svg) của The Tango! Desktop Project (public domain); ảnh nền [RustCodeOnScreen.jpg](https://commons.wikimedia.org/wiki/File:RustCodeOnScreen.jpg) của Slashme (CC0); ảnh quảng cáo [Laptop on desk book stacks](https://commons.wikimedia.org/wiki/File:Laptop_on_desk_book_stacks_(Unsplash).jpg) của Freddie Marriage và [Laptop on a neat desk](https://commons.wikimedia.org/wiki/File:Laptop_on_a_neat_desk_(Unsplash).jpg) của Norbert Levajsics (CC0, Unsplash), đã cắt và đổi sang đúng tên tệp của đề.
