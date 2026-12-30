# Sweetie

Web app nhỏ cho hai người lưu kỷ niệm: đếm ngày, ảnh, thư hẹn ngày mở, điều muốn làm, bản đồ nơi đã đi. Thêm ra màn hình chính là dùng như app.

- Repo này chỉ chứa giao diện. Không có dữ liệu, ảnh hay mã vào app.
- Dữ liệu nằm trong một Google Sheet riêng, ảnh nằm trong Google Drive, đọc và ghi qua Apps Script. Phải có mã mới xem được.
- `config.js`: link Apps Script. `kho.js`: nối với Sheet. `canh.js`: tranh động. `sw.js`: mở nhanh và mở khi mất mạng, đổi `BAN` mỗi lần cập nhật.

## Widget iPhone

`widget/Sweetie.js` chạy trong app Scriptable (miễn phí). Tranh của widget nằm trong `widget/`, web app không tải thư mục này. Đổi danh sách cảnh trong `app.js` thì đổi theo ở đây.
