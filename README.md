# MiTV Web 1.5.0

[Trang MiTV Web](https://vanncuong97.github.io/mitv-web/) · [Tải ứng dụng Windows x64](https://vanncuong97.github.io/mitv-web/MiTV-Web.exe?v=1.5.0)

Trang web cung cấp ứng dụng Windows và hướng dẫn kết nối. Các lệnh cài đặt chỉ chạy từ trang điều khiển trên thiết bị đang mở MiTV Web.

## Kết nối TV Xiaomi

1. Kết nối máy tính hoặc điện thoại với cùng mạng Wi-Fi của TV. Bật gỡ lỗi ADB trên TV.
2. Trên Windows x64, tải và chạy `MiTV-Web.exe`. Nếu máy thiếu ADB, ứng dụng sẽ hỏi trước khi tải [Platform-Tools của Google](https://developer.android.com/tools/releases/platform-tools). Trên điện thoại Android đã thiết lập, chạm lối tắt **MiTV Web** và giữ Termux chạy.
3. Nếu trình duyệt chưa tự mở, chọn **Mở trang điều khiển** trên cùng thiết bị. Chọn **Tìm TV** hoặc nhập IP. Nhấn **Cho phép** trên TV khi được hỏi.
4. Kiểm tra tên TV, địa chỉ IP và các tác vụ trước khi xác nhận cài đặt. Các tác vụ có thể thay đổi màn hình chính, tắt ứng dụng gốc hoặc khởi động lại TV.

Khi nâng cấp, đợi tác vụ hoàn tất rồi thoát phiên bản cũ trước khi mở bản mới. Trên Windows, nhấp chuột phải vào biểu tượng MiTV Web cạnh đồng hồ rồi chọn **Thoát MiTV Web**.

## Điều khiển TV

Kết nối TV rồi bật **Điều khiển TV** trong **Tổng quan**. Bật thêm **Phản chiếu màn hình** để bấm, kéo, chạm hoặc cuộn trên hình TV. Hai công tắc đều tắt khi mới mở trang. Khi bắt đầu cài đặt, MiTV Web tắt điều khiển để tránh bấm nhầm.

- Các phím điều hướng, OK, Home, Quay lại, Menu, âm lượng, chuyển kênh và phát nội dung dùng được cả khi không truyền hình ảnh. Chọn **Thêm phím** để xem phím số và các chức năng bổ sung.
- Khi khung hình có tiêu điểm, chuột phải quay lại, chuột giữa về trang chủ. Dùng Alt + K để mở bàn phím và Alt + F để xem toàn màn hình. Nếu ứng dụng TV hỗ trợ, có thể chụm hai ngón hoặc giữ Ctrl và kéo để thu phóng.
- Chọn ô nhập trên TV rồi dùng **Bàn phím** để gửi chữ có dấu. Thao tác dán sẽ thay đổi bộ nhớ tạm của TV. Không dán mật khẩu. MiTV Web không tự đồng bộ bộ nhớ tạm.
- MiTV Web dùng [scrcpy-server 5.2](https://github.com/Genymobile/scrcpy/releases/tag/v5.2) của Genymobile, phân phối nguyên bản theo [Apache 2.0](https://github.com/Genymobile/scrcpy/blob/v5.2/LICENSE). Khi bật điều khiển hoặc phản chiếu từ Windows, công cụ chuyển thành phần này tới thư mục tạm trên TV qua ADB. Khi tắt, công cụ đóng kết nối và dọn tệp tạm nếu còn liên lạc với TV.
- Nếu TV không chạy được scrcpy, MiTV Web chuyển sang ADB cơ bản, hỗ trợ phím, thao tác một ngón và văn bản không dấu. Chức năng thực tế tùy TV và ứng dụng đang mở.

## Phản chiếu màn hình

Trong trang điều khiển, kết nối TV và bật **Phản chiếu màn hình** ở mục **Tổng quan**. Khung xem hỗ trợ phóng to toàn màn hình trên trình duyệt tương thích. Nếu không nhận được video, ứng dụng tự chuyển sang cập nhật từng ảnh.

Trên Windows, chọn **Hình ảnh** hoặc biểu tượng cài đặt trong khung xem để chỉnh video scrcpy. Bấm **Áp dụng** để lưu trên trình duyệt này. Khi đang xem, luồng hình ảnh khởi động lại và điều khiển vẫn kết nối.

| Cấu hình | Độ phân giải tối đa | Giới hạn FPS | Tốc độ bit |
| --- | --- | --- | --- |
| Tiết kiệm | 480p | 15 | 1 Mbps |
| Cân bằng (mặc định) | 720p | 30 | 4 Mbps |
| Rõ nét | 1080p | 60 | 12 Mbps |

Có thể chọn riêng các mức từ 480p đến 4K, 15 đến 60 FPS và 1 đến 32 Mbps. Độ phân giải thực tế tùy màn hình và khả năng mã hóa của TV. FPS có thể giảm khi hình ít thay đổi. Nếu hình giật, thử **Tiết kiệm**. Khi thấy **Cập nhật từng ảnh**, các thông số trên không có hiệu lực. Bấm **Áp dụng** để thử lại scrcpy.

Ứng dụng chỉ truyền hình ảnh về thiết bị đang điều khiển, không thu âm hay lưu bản ghi. Một số nội dung được bảo vệ có thể hiện màu đen. Nhấn **Tắt** hoặc gạt lại công tắc để dừng. Khi rời mục Tổng quan, chuyển sang tab khác hoặc đổi TV, bạn cần bật lại công tắc nếu muốn xem tiếp.

## Kiểm tra bản tải xuống

Bản Windows 1.5.0 chưa có chữ ký số. Mã SHA-256 của `MiTV-Web.exe` là

```
7B3048E08BC259CCA167A00B927AF19B055CF1A3A806FBF810429BBE401DEE8F
```

Vann Cuong · 0969 589 297
