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
├── js/            (từ ex12)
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

## Cài đặt

Bài chỉ dùng HTML, CSS và JavaScript thuần, không cần cài thêm thư viện.

1. Tải repository về máy:

   ```
   git clone https://github.com/trongngdinh-cpu/cse122-2551261092.git
   ```

2. Mở `exNN/index.html` bằng trình duyệt.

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

## Nguồn ảnh

- ex18: [Sesbania javanica](https://commons.wikimedia.org/wiki/File:%E6%B2%BC%E7%94%9F%E7%94%B0%E8%8F%81_Sesbania_javanica_-%E9%A6%99%E6%B8%AF%E6%A2%85%E6%A8%B9%E5%9D%91%E5%85%AC%E5%9C%92_Mui_Shue_Hang_Park,_Hong_Kong-_%289213325435%29.jpg), tác giả 阿橋 HQ, giấy phép CC BY-SA 2.0.
- ex19: [Vietnam, Mui Ne sand dunes](https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne_sand_dunes.jpg), tác giả Vyacheslav Argenberg, giấy phép CC BY 4.0.
