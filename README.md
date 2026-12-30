# MiTV Web 1.3.7

[Trang MiTV Web](https://vanncuong97.github.io/mitv-web/) · [Tải ứng dụng Windows x64](https://vanncuong97.github.io/mitv-web/MiTV-Web.exe?v=1.3.7)

Trang web cung cấp ứng dụng Windows và hướng dẫn kết nối. Các lệnh cài đặt chỉ chạy từ trang điều khiển trên thiết bị đang mở MiTV Web.

## Kết nối TV Xiaomi

1. Kết nối máy tính hoặc điện thoại với cùng mạng Wi-Fi của TV. Bật gỡ lỗi ADB trên TV.
2. Trên Windows x64, tải và chạy `MiTV-Web.exe`. Nếu máy thiếu ADB, ứng dụng sẽ hỏi trước khi tải [Platform-Tools của Google](https://developer.android.com/tools/releases/platform-tools). Trên điện thoại Android đã thiết lập, chạm lối tắt **MiTV Web** và giữ Termux chạy.
3. Nếu trình duyệt chưa tự mở, chọn **Mở trang điều khiển** trên cùng thiết bị. Chọn **Tìm TV** hoặc nhập IP. Nhấn **Cho phép** trên TV khi được hỏi.
4. Kiểm tra tên TV, địa chỉ IP và các tác vụ trước khi xác nhận cài đặt. Các tác vụ có thể thay đổi màn hình chính, tắt ứng dụng gốc hoặc khởi động lại TV.

Khi nâng cấp, đợi tác vụ hoàn tất rồi thoát phiên bản cũ trước khi mở bản mới. Trên Windows, nhấp chuột phải vào biểu tượng MiTV Web cạnh đồng hồ rồi chọn **Thoát MiTV Web**.

## Kiểm tra bản tải xuống

Bản Windows 1.3.7 chưa có chữ ký số. Mã SHA-256 của `MiTV-Web.exe` là

```
76127774AB88731FA80F58AE8378763CB9D58D0419D4AD631AC8D45C259298C3
```

Vann Cuong · 0969 589 297
