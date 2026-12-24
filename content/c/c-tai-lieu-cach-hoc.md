---
title: Tài liệu và cách học lập trình C hiệu quả
---
Học lập trình không khó, nhưng học **đúng cách** sẽ giúp bạn tiến bộ nhanh hơn rất nhiều. Bài này gợi ý công cụ, tài liệu và lộ trình để học C.

## 1. Cài đặt công cụ
Để viết và chạy chương trình C, bạn cần một **trình soạn thảo/IDE** và một **trình biên dịch**:
- **Code::Blocks** hoặc **Dev-C++**: cài một lần là có sẵn trình biên dịch, rất hợp người mới.
- **Visual Studio Code** + **GCC/MinGW**: nhẹ, đẹp, dùng được cho nhiều ngôn ngữ.
- **Trình biên dịch online**: OnlineGDB, Programiz… chạy ngay trên trình duyệt, không cần cài.

Trên Linux/macOS, bạn có thể biên dịch bằng terminal:
```bash
gcc hello.c -o hello
./hello
```

## 2. Lộ trình học
1. Cú pháp cơ bản: biến, kiểu dữ liệu, nhập xuất, toán tử.
2. Rẽ nhánh (`if`, `switch`) và vòng lặp (`for`, `while`).
3. Hàm và các bài toán lý thuyết số (số nguyên tố, ước, UCLN…).
4. Mảng 1 chiều, mảng 2 chiều.
5. Con trỏ và cấp phát động.
6. Chuỗi ký tự, struct, đọc ghi file.

Lộ trình này cũng chính là thứ tự các chương trong khóa học bên trái.

## 3. Mẹo học hiệu quả
- **Gõ lại code, đừng copy**: tay gõ giúp não nhớ cú pháp.
- **Sửa thử và đoán kết quả**: thay đổi một con số rồi đoán xem output thay đổi thế nào trước khi chạy.
- **Đọc thông báo lỗi**: trình biên dịch luôn nói lỗi ở dòng nào. Tập đọc lỗi là kỹ năng quan trọng nhất.
- **Làm bài tập mỗi ngày**: 30 phút mỗi ngày tốt hơn 5 tiếng vào cuối tuần.
- **Vẽ ra giấy**: với vòng lặp và mảng, hãy tự chạy tay từng bước.

:::warn Đừng chỉ xem video
Xem người khác code thì thấy dễ, tự code mới thấy khó. Sau mỗi bài, hãy tắt bài giảng và tự viết lại ví dụ.
:::

## 4. Tài liệu tham khảo
- *The C Programming Language* (Kernighan & Ritchie): cuốn sách kinh điển do chính tác giả của C viết.
- [cppreference.com (phần C)](https://en.cppreference.com/w/c): tra cứu hàm thư viện chuẩn.
- Các trang luyện tập: Codeforces, SPOJ, LeetCode, HackerRank.
