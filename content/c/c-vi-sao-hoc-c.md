---
title: Vì sao nên học lập trình với ngôn ngữ C?
---
C ra đời từ đầu những năm 1970 nhưng tới nay vẫn là một trong những ngôn ngữ được dùng nhiều nhất thế giới. Bài này giải thích vì sao C là lựa chọn rất tốt cho người mới bắt đầu học lập trình.

## 1. Ngôn ngữ C là gì?
C là ngôn ngữ lập trình **biên dịch**, do Dennis Ritchie phát triển tại Bell Labs để viết hệ điều hành UNIX. Code C được trình biên dịch (compiler) dịch thẳng ra mã máy nên chạy rất nhanh.

Rất nhiều ngôn ngữ phổ biến hiện nay như C++, Java, C#, JavaScript, PHP… đều mượn cú pháp của C. Học C xong, bạn sẽ thấy các ngôn ngữ này rất quen thuộc.

## 2. Lý do nên học C
- **Hiểu máy tính hoạt động thế nào**: C cho bạn làm việc trực tiếp với bộ nhớ qua con trỏ, giúp hiểu biến, mảng, chuỗi thật sự được lưu ra sao.
- **Nền tảng cho thuật toán**: cú pháp gọn, ít "phép màu" ẩn, rất hợp để luyện tư duy lập trình và cấu trúc dữ liệu & giải thuật.
- **Tốc độ cao**: C thường nằm trong nhóm ngôn ngữ chạy nhanh nhất.
- **Ứng dụng rộng**: hệ điều hành (Linux, nhân Windows), trình điều khiển thiết bị, vi điều khiển, IoT, cơ sở dữ liệu (SQLite, MySQL), trình thông dịch Python…
- **Có trong chương trình học**: hầu hết các trường đại học kỹ thuật dạy C ở môn Nhập môn lập trình hoặc Kỹ thuật lập trình.

## 3. C khác gì C++?
| | C | C++ |
|---|---|---|
| Kiểu lập trình | Thủ tục (hàm) | Thủ tục + hướng đối tượng |
| Nhập xuất | `printf`, `scanf` | `cin`, `cout` (vẫn dùng được `printf`) |
| Thư viện | Thư viện chuẩn nhỏ gọn | Thêm STL: `vector`, `string`, `map`… |
| Độ khó | Ít khái niệm hơn | Nhiều khái niệm hơn |

:::tip Nên học C hay C++ trước?
Nếu mục tiêu là hiểu sâu nền tảng, học C trước rồi lên C++ rất tự nhiên vì C++ gần như bao trọn C. Nếu cần thi lập trình gấp, có thể học thẳng C++.
:::

## 4. Một chương trình C trông như thế nào?
```c
#include <stdio.h>

int main() {
    printf("Chao mung ban den voi ngon ngu C!\n");
    return 0;
}
```
```output
Chao mung ban den voi ngon ngu C!
```
Đừng lo nếu chưa hiểu từng dòng, bài [Hello World](c-hello-world.html) sẽ giải thích chi tiết.
