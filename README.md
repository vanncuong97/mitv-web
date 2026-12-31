# MiTV Web 1.6.1

[Trang MiTV Web](https://vanncuong97.github.io/mitv-web/) · [Tải ứng dụng Windows x64](https://vanncuong97.github.io/mitv-web/MiTV-Web.exe?v=1.6.1)

Trên Windows, bấm **Bắt đầu** trên trang web để mở MiTV Web sau lần thiết lập đầu tiên. Bạn chọn TV và xác nhận các tác vụ trong trang điều khiển trên máy của mình.

## Mở từ website trên Windows

1. **Lần đầu** · Chọn **Tải cho Windows** rồi chạy `MiTV-Web.exe` trên Windows x64. Ứng dụng lưu một bản trong thư mục riêng của tài khoản Windows và đăng ký liên kết mở từ website. Không cần quyền quản trị.
2. **Những lần sau** · Truy cập [MiTV Web](https://vanncuong97.github.io/mitv-web/), bấm **Bắt đầu** rồi xác nhận mở ứng dụng nếu trình duyệt hỏi. Bạn có thể thoát ứng dụng sau khi dùng. MiTV Web không tự chạy khi đăng nhập Windows.
3. **Khi ứng dụng đang chạy** · Chọn **Mở trang điều khiển** trên cùng máy hoặc nhấp vào biểu tượng MiTV Web cạnh đồng hồ.

Nếu nút **Bắt đầu** chưa hoạt động, hãy tải và chạy bản Windows mới nhất. Để gỡ liên kết, nhấp chuột phải vào biểu tượng MiTV Web cạnh đồng hồ rồi chọn **Gỡ liên kết với website**.

## Kết nối TV Xiaomi

1. Kết nối máy tính hoặc điện thoại với cùng mạng Wi-Fi của TV. Bật gỡ lỗi ADB trên TV.
2. Trên Windows, mở MiTV Web như hướng dẫn ở trên. Nếu máy thiếu ADB, ứng dụng sẽ hỏi trước khi tải [Platform-Tools của Google](https://developer.android.com/tools/releases/platform-tools). Trên điện thoại Android đã thiết lập, chạm lối tắt **MiTV Web** và giữ Termux chạy.
3. Nếu trình duyệt chưa tự mở, chọn **Mở trang điều khiển** trên cùng thiết bị. Chọn **Tìm TV** hoặc nhập IP. Nhấn **Cho phép** trên TV khi được hỏi.
4. Kiểm tra tên TV, địa chỉ IP và các tác vụ trước khi xác nhận. Khi chọn cả hai bước đầu, MiTV kiểm tra tài nguyên, tắt ứng dụng gốc rồi cài và xác minh Projectivy Launcher. Giữ TV và mạng hoạt động đến khi hoàn tất. Nếu chỉ tắt ứng dụng gốc hoặc cài Projectivy không thành công, TV có thể mất màn hình chính.

Khi nâng cấp, đợi tác vụ hoàn tất rồi thoát phiên bản cũ trước khi mở bản mới. Trên Windows, nhấp chuột phải vào biểu tượng MiTV Web cạnh đồng hồ rồi chọn **Thoát MiTV Web**.

## Điều khiển TV

Trên Windows, kết nối TV rồi bật **Phản chiếu màn hình** để dùng chuột và bàn phím trong cửa sổ scrcpy riêng. Bật **Điều khiển TV** nếu muốn dùng thêm remote trên trang. Nếu chọn **Trong web**, bật cả hai công tắc để thao tác trên hình TV. Khi bắt đầu cài đặt, MiTV Web dừng điều khiển và đóng cửa sổ scrcpy riêng.

- Các phím điều hướng, OK, Home, Quay lại, Menu, âm lượng, chuyển kênh và phát nội dung dùng được cả khi không truyền hình ảnh. Chọn **Thêm phím** để xem phím số và các chức năng bổ sung.
- Trong khung xem trên web, chuột phải quay lại, chuột giữa về trang chủ. Dùng Alt + K để mở bàn phím và Alt + F để xem toàn màn hình. Nếu ứng dụng TV hỗ trợ, có thể chụm hai ngón hoặc giữ Ctrl và kéo để thu phóng.
- Chọn ô nhập trên TV rồi dùng **Bàn phím** để gửi chữ có dấu. Thao tác dán sẽ thay đổi bộ nhớ tạm của TV. Không dán mật khẩu. MiTV Web không tự đồng bộ bộ nhớ tạm.
- MiTV Web dùng [scrcpy-server 5.2](https://github.com/Genymobile/scrcpy/releases/tag/v5.2) của Genymobile, phân phối nguyên bản theo [Apache 2.0](https://github.com/Genymobile/scrcpy/blob/v5.2/LICENSE). Khi bật điều khiển hoặc phản chiếu từ Windows, công cụ chuyển thành phần này tới thư mục tạm trên TV qua ADB. Khi tắt, công cụ đóng kết nối và dọn tệp tạm nếu còn liên lạc với TV.
- Nếu TV không chạy được scrcpy, MiTV Web chuyển sang ADB cơ bản, hỗ trợ phím, thao tác một ngón và văn bản không dấu. Chức năng thực tế tùy TV và ứng dụng đang mở.

## Phản chiếu màn hình

**Cửa sổ scrcpy** là lựa chọn mặc định trên Windows. Lần đầu bật, ứng dụng tải [scrcpy cho Windows](https://github.com/Genymobile/scrcpy/releases/tag/v5.2) từ Genymobile (khoảng 12 MB), kiểm tra tệp và lưu cho lần sau. Kéo thanh tiêu đề để di chuyển, kéo viền để đổi kích thước. Chuyển tab hoặc đóng trình duyệt vẫn giữ cửa sổ. Bấm dấu X, tắt phản chiếu hoặc thoát MiTV Web để dừng.

**Trong web** hiển thị TV ngay trong trang. Nếu không nhận được video, ứng dụng thử cập nhật từng ảnh. Khi chuyển tab hoặc rời Tổng quan, khung hình và điều khiển trên trang tự tắt.

Trên Windows, chọn **Hình ảnh** để giữ mặc định scrcpy hoặc chọn thông số riêng. Bấm **Áp dụng** để lưu trên trình duyệt này. Khi đang xem, ứng dụng sẽ mở lại cửa sổ hoặc khởi động lại luồng hình ảnh trong web.

| Cấu hình | Độ phân giải tối đa | Giới hạn FPS | Tốc độ bit |
| --- | --- | --- | --- |
| Tiết kiệm | 480p | 15 | 1 Mbps |
| Cân bằng (mặc định trong web) | 720p | 30 | 4 Mbps |
| Rõ nét | 1080p | 60 | 12 Mbps |

Có thể chọn riêng các mức từ 480p đến 4K, 15 đến 60 FPS và 1 đến 32 Mbps. Độ phân giải thực tế tùy màn hình và khả năng mã hóa của TV. FPS có thể giảm khi hình ít thay đổi. Nếu hình giật, thử **Tiết kiệm**. Khi thấy **Cập nhật từng ảnh**, các thông số trên không có hiệu lực. Bấm **Áp dụng** để thử lại scrcpy.

Ứng dụng chỉ truyền hình ảnh về thiết bị đang điều khiển, không thu âm hay lưu bản ghi. Một số nội dung được bảo vệ có thể hiện màu đen. Khi đổi TV, bạn cần bật lại công tắc nếu muốn xem tiếp.

## Kiểm tra bản tải xuống

Bản Windows 1.6.1 chưa có chữ ký số. Mã SHA-256 của `MiTV-Web.exe` là

```
DE8BBFCFDE2875F9207C66D5A46F943B576C7B299BB4C8B27A0754A60C818A20
```

Vann Cuong · 0969 589 297
