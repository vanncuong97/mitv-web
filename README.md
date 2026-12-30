# MiTV Web 1.3.8

[Trang MiTV Web](https://vanncuong97.github.io/mitv-web/) · [Tải ứng dụng Windows x64](https://vanncuong97.github.io/mitv-web/MiTV-Web.exe?v=1.3.8)

Trang web cung cấp ứng dụng Windows và hướng dẫn kết nối. Các lệnh cài đặt chỉ chạy từ trang điều khiển trên thiết bị đang mở MiTV Web.

## Kết nối TV Xiaomi

1. Kết nối máy tính hoặc điện thoại với cùng mạng Wi-Fi của TV. Bật gỡ lỗi ADB trên TV.
2. Trên Windows x64, tải và chạy `MiTV-Web.exe`. Nếu máy thiếu ADB, ứng dụng sẽ hỏi trước khi tải [Platform-Tools của Google](https://developer.android.com/tools/releases/platform-tools). Trên điện thoại Android đã thiết lập, chạm lối tắt **MiTV Web** và giữ Termux chạy.
3. Nếu trình duyệt chưa tự mở, chọn **Mở trang điều khiển** trên cùng thiết bị. Chọn **Tìm TV** hoặc nhập IP. Nhấn **Cho phép** trên TV khi được hỏi.
4. Kiểm tra tên TV, địa chỉ IP và các tác vụ trước khi xác nhận cài đặt. Các tác vụ có thể thay đổi màn hình chính, tắt ứng dụng gốc hoặc khởi động lại TV.

Khi nâng cấp, đợi tác vụ hoàn tất rồi thoát phiên bản cũ trước khi mở bản mới. Trên Windows, nhấp chuột phải vào biểu tượng MiTV Web cạnh đồng hồ rồi chọn **Thoát MiTV Web**.

## Phản chiếu màn hình

Trong trang điều khiển, kết nối TV và bật **Phản chiếu màn hình** ở mục **Tổng quan**. Khung xem hỗ trợ phóng to toàn màn hình trên trình duyệt tương thích. Nếu không nhận được video, ứng dụng tự chuyển sang cập nhật từng ảnh.

Ứng dụng chỉ truyền hình ảnh về thiết bị đang điều khiển, không thu âm hay lưu bản ghi. Một số nội dung được bảo vệ có thể hiện màu đen. Nhấn **Tắt** hoặc gạt lại công tắc để dừng. Khi rời mục Tổng quan, chuyển sang tab khác hoặc đổi TV, bạn cần bật lại công tắc nếu muốn xem tiếp.

## Kiểm tra bản tải xuống

Bản Windows 1.3.8 chưa có chữ ký số. Mã SHA-256 của `MiTV-Web.exe` là

```
EF79CBA2D7628D8CF63CDE0165F7699B729877B3258F1CE104BC4E7DDA9BE478
```

Vann Cuong · 0969 589 297
