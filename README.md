# CSE122 - Phát triển ứng dụng Web cơ bản

- Họ tên: Nguyễn Đình Trọng
- Mã sinh viên: 2551261092
- Lớp: CSE122-67TTNT02

## Cấu trúc

Mỗi bài tập nằm trong một thư mục `exNN` (ex01, ex02, ...):

```
exNN/
├── index.html
├── css/
│   └── style.css
├── js/            (nếu đề yêu cầu)
│   └── script.js
└── images/        (nếu bài có ảnh)
```

## Danh sách bài

- ex01 - ex08: các bài HTML5 và CSS cơ bản.
- ex09: Trang hồ sơ cá nhân trực tuyến (CV Online), bố cục 2 cột bằng CSS Grid, avatar chữ tròn và thẻ kỹ năng dạng viên thuốc.
- ex10: Form liên hệ HTML5, bố cục 2 cột bằng CSS Grid, label gắn với ô nhập qua for và id, có responsive.
- ex11: Thư viện ảnh danh thắng Việt Nam, dùng figure và figcaption, lưới 3 cột bằng CSS Grid, ảnh đồng bộ chiều cao bằng object-fit, có responsive.
- ex12: Ứng dụng in lịch tờ theo ngày, tháng, năm. JavaScript tính thứ bằng Date và Intl.DateTimeFormat, chào theo giờ máy tính, có responsive.
- ex13: Đồng hồ số điện tử thời gian thực. JavaScript tách chữ số hàng chục, hàng đơn vị để đổi ảnh LED mỗi giây bằng setInterval, chào theo giờ máy tính, có responsive.
- ex14: Trang 6 kỳ quan thiên nhiên Việt Nam. JavaScript tạo 6 thẻ từ một mảng đối tượng, lưới 3 cột bằng CSS Grid, có responsive.
- ex15: Máy tính bỏ túi. JavaScript tự phân tích biểu thức theo đúng thứ tự ưu tiên, không dùng eval, báo lỗi khi chia cho 0 hoặc biểu thức chưa đủ, có responsive.
- ex16: Danh sách việc cần làm. Thêm, đánh dấu hoàn thành, xóa và tự đếm số việc còn lại từ một mảng trạng thái JavaScript, có responsive.
- ex17: Form đăng ký tài khoản. JavaScript kiểm tra họ tên, email, mật khẩu và xác nhận mật khẩu ngay khi gõ và khi bấm Đăng ký, có responsive.
- ex18: Bài viết "Bông điên điển", bố cục 2 cột bằng CSS Grid, chữ cái đầu phóng to bằng ::first-letter, danh sách 2 cột bằng columns, có responsive.
- ex19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ", bố cục ảnh trái chữ phải bằng CSS Grid, tiêu đề có bóng đổ kép, khung nội dung viền nét đứt, có responsive.
- ex20: Phòng thí nghiệm 13 hiệu ứng ảnh bằng CSS filter, transform, mask và bộ lọc SVG, chuyển hiệu ứng bằng radio và :has() nên không cần JavaScript, có responsive.
- ex21: Cổng thông tin 4 vùng (banner, menu, nội dung, quảng cáo) bằng grid-template-areas thay cho frameset, banner kết hợp màu nền và ảnh nền, menu dùng linear-gradient, có responsive.
- ex22: Chuyển đổi giao diện Sáng / Tối bằng biến CSS trong :root, ghi đè bằng class .toi, nút gạt viết bằng JavaScript, màu chuyển mượt bằng transition, có responsive.
- ex23: Thư viện 6 ảnh danh lam bằng CSS Grid 3 cột, rê chuột phóng to ảnh bằng transform: scale, lớp phủ chú thích bằng linear-gradient, có responsive.
- ex24: Bảng giá 3 gói khoá học bằng CSS Grid, gói Pro nổi bật bằng viền, translateY và bóng đổ, các thẻ cao bằng nhau, nút thẳng hàng ở đáy, có responsive.
- ex25: Trang du lịch dùng Bootstrap 6 với Navbar có menu Drawer trên điện thoại và lưới 12 cột hiển thị 3 thẻ địa danh.
- ex26: Form đăng ký CLB Lập trình Web dùng Bootstrap 6, kiểm tra hợp lệ bằng data-bs-validate và checkValidity(), hiện thông báo kết quả bằng JavaScript.
- ex27: Trang danh lam thắng cảnh dùng Bootstrap 6 với lưới Card, hộp thoại Dialog đổi nội dung theo nút bấm và Accordion dựng trên &lt;details&gt;.
- ex28: Trang giới thiệu hành trình du lịch dùng Bootstrap 6 với Carousel trình chiếu 3 ảnh có chú thích và Nav Pills chuyển 3 tab thông tin.
- ex29: Bảng kết quả học tập dùng Bootstrap 6 với bảng sọc, đầu bảng tối, huy hiệu trạng thái và thanh phân trang đổi trang đang chọn bằng JavaScript.
- ex30: Bảng điều khiển quản trị dùng Bootstrap 6 với thanh bên cố định 230px, 4 thẻ chỉ số có thanh tiến độ và danh sách tiến độ theo chương.

## Cài đặt

Bài chỉ dùng HTML, CSS và JavaScript thuần, không cần cài thêm thư viện. Riêng ex25 đến ex30 tải Bootstrap 6 qua CDN nên cần có mạng khi mở.

1. Tải repository về máy:

   ```
   git clone https://github.com/trongngdinh-cpu/cse122-2551261092.git
   ```

2. Mở `exNN/index.html` bằng trình duyệt.

   Hoặc chạy `npm start` (cần cài Node.js) để mở cả repository bằng máy chủ cục bộ, rồi vào `/exNN/` trên trình duyệt.

## Hướng dẫn sử dụng

- ex21: Mở trang để xem bố cục 4 vùng. Thu nhỏ cửa sổ dưới 768px, các vùng xếp thành 1 cột.
- ex22: Bấm nút gạt ở góc phải để chuyển giữa chế độ Sáng và Tối. Dòng cuối trang cho biết chế độ đang bật.
- ex23: Rê chuột lên từng ảnh để ảnh phóng to, chú thích nằm ở lớp phủ phía dưới ảnh.
- ex24: Rê chuột lên từng gói để thẻ nhấc lên. Gói Pro luôn được làm nổi bật.
- ex25: Trên màn hình nhỏ, bấm nút ☰ để mở menu Drawer, bấm × để đóng.
- ex26: Điền họ tên, mã sinh viên, email rồi bấm "Đăng ký ngay" để xem thông báo. Ô bỏ trống hoặc email sai sẽ bị báo lỗi. Bấm "Nhập lại" để xoá form và ẩn thông báo.
- ex27: Bấm "Chi tiết" ở mỗi thẻ để mở hộp thoại thông tin của địa danh đó, bấm "Đóng", dấu × hoặc phím Esc để đóng. Bấm tiêu đề trong khối câu hỏi để mở mục tương ứng, mục kia tự đóng.
- ex28: Bấm mũi tên hoặc chấm chỉ mục để chuyển ảnh, bấm các tab Giới thiệu, Lịch trình, Chi phí để xem nội dung.
- ex29: Bấm số trang 1, 2, 3 để đổi trang đang chọn. Thu nhỏ cửa sổ để thấy bảng cuộn ngang.
- ex30: Mở trang để xem bảng điều khiển. Dưới 768px các thẻ chỉ số xếp thành 1 cột.

## Ảnh chụp màn hình

![Bài 10 - Form liên hệ](screenshots/ex10.png)

![Bài 12 - In lịch tờ](screenshots/ex12.png)

![Bài 13 - Đồng hồ số điện tử](screenshots/ex13.png)

![Bài 14 - 6 kỳ quan thiên nhiên Việt Nam](screenshots/ex14.png)

![Bài 15 - Máy tính bỏ túi](screenshots/ex15.png)

![Bài 16 - Danh sách việc cần làm](screenshots/ex16.png)

![Bài 17 - Form đăng ký tài khoản](screenshots/ex17.png)

![Bài 18 - Bông điên điển](screenshots/ex18.png)

![Bài 19 - Mũi Né](screenshots/ex19.png)

![Bài 20 - Hiệu ứng ảnh](screenshots/ex20.png)

![Bài 21 - Cổng thông tin Grid Areas](screenshots/ex21.png)

![Bài 22 - Chế độ Tối / Sáng](screenshots/ex22.png)

![Bài 23 - Thư viện ảnh Hover](screenshots/ex23.png)

![Bài 24 - Bảng giá](screenshots/ex24.png)

![Bài 25 - Trang du lịch Bootstrap](screenshots/ex25.png)

![Bài 26 - Form đăng ký CLB](screenshots/ex26.png)

![Bài 27 - Danh lam thắng cảnh](screenshots/ex27.png)

![Bài 28 - Carousel và Tabs](screenshots/ex28.png)

![Bài 29 - Bảng kết quả học tập](screenshots/ex29.png)

![Bài 30 - Admin Dashboard](screenshots/ex30.png)

## Nguồn ảnh

- ex18: [Sesbania javanica](https://commons.wikimedia.org/wiki/File:%E6%B2%BC%E7%94%9F%E7%94%B0%E8%8F%81_Sesbania_javanica_-%E9%A6%99%E6%B8%AF%E6%A2%85%E6%A8%B9%E5%9D%91%E5%85%AC%E5%9C%92_Mui_Shue_Hang_Park,_Hong_Kong-_%289213325435%29.jpg), tác giả 阿橋 HQ, giấy phép CC BY-SA 2.0.
- ex19: [Vietnam, Mui Ne sand dunes](https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne_sand_dunes.jpg), tác giả Vyacheslav Argenberg, giấy phép CC BY 4.0.
- ex21: Biểu tượng [Computer.svg](https://commons.wikimedia.org/wiki/File:Computer.svg) của The Tango! Desktop Project (public domain); ảnh nền [RustCodeOnScreen.jpg](https://commons.wikimedia.org/wiki/File:RustCodeOnScreen.jpg) của Slashme (CC0); ảnh quảng cáo [Laptop on desk book stacks](https://commons.wikimedia.org/wiki/File:Laptop_on_desk_book_stacks_(Unsplash).jpg) của Freddie Marriage và [Laptop on a neat desk](https://commons.wikimedia.org/wiki/File:Laptop_on_a_neat_desk_(Unsplash).jpg) của Norbert Levajsics (CC0, Unsplash), đã cắt và đổi sang đúng tên tệp của đề.
