# Bật "Gửi lời chúc" + lưu danh sách xác nhận (làm 1 lần, ~5 phút, miễn phí)

1. Vào https://sheets.google.com → tạo bảng tính mới, đặt tên "Thiệp cưới".
2. Menu **Tiện ích mở rộng → Apps Script**.
3. Xoá hết code có sẵn, dán toàn bộ nội dung file `apps-script.gs` → bấm biểu tượng lưu.
4. Bấm **Triển khai → Tùy chọn triển khai mới** → biểu tượng bánh răng chọn **Ứng dụng web**:
   - Thực thi dưới tên: **Tôi**
   - Ai có quyền truy cập: **Bất kỳ ai**
   → **Triển khai** → cấp quyền khi Google hỏi (Nâng cao → Đi tới… → Cho phép).
5. Copy **URL ứng dụng web** (dạng https://script.google.com/macros/s/.../exec).
6. Mở file `ren/ren.js` trên GitHub, tìm dòng `wishApi: '',` và dán URL vào giữa hai dấu nháy.
   (Cả hai mẫu hồng và trắng dùng chung file này.)
7. Commit, chờ Vercel "Ready".

Sau đó:
- Trong Sheet sẽ có 2 tab tự tạo: **LoiChuc** (lời chúc) và **XacNhan** (ai đến / không đến).
- Muốn ẩn một lời chúc không hay: xoá chữ `x` ở cột "Hiện".
- Mỗi lần sửa mã Apps Script phải Triển khai lại (Quản lý triển khai → sửa → Phiên bản mới).
