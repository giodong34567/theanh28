# TheAnh28: web dạy lập trình (HTML/CSS/JS thuần)

## Chạy thử
Mở thẳng `index.html` bằng trình duyệt, hoặc chạy server: `python3 -m http.server 8000` rồi vào http://localhost:8000

## Cấu trúc
- `assets/lessons.js`: danh sách khóa học / chương / bài (sidebar, trang chủ, bài trước/tiếp đều lấy từ đây)
- `assets/style.css`, `assets/app.js`: giao diện và các chức năng (sidebar, mục lục, copy code, dark mode…)
- `content/<khóa>/*.md`: **nội dung bài học viết bằng Markdown** (khóa C: `content/c/`)
- `tools/build.py`: chuyển Markdown → `lessons/*.html` và kiểm tra code C
- `lessons/*.html`: trang bài học (các bài C được sinh tự động, đừng sửa tay)
- `lessons/_template.html`, `lessons/cpp-*.html`: các bài C++ viết tay bằng HTML

## Thêm / sửa bài (khuyên dùng Markdown)
1. Tạo hoặc sửa file `content/c/<slug>.md`.
2. Khai báo `slug` và tiêu đề trong `assets/lessons.js` (đúng chương, đúng thứ tự).
3. Chạy:
   ```
   python3 tools/build.py --check
   ```
   Lệnh này sinh lại HTML, đồng thời **biên dịch bằng gcc và chạy mọi ví dụ C**, so sánh với khối OUTPUT. Nếu sai, nó in ra output thật để bạn sửa.
   (Bỏ `--check` nếu máy không có gcc, khi đó chỉ build HTML.)

Muốn tạo khóa mới (ví dụ `content/cpp/`), chỉ cần tạo thư mục và khai báo khóa có `id: "cpp"` trong `lessons.js`.

## Cú pháp bài viết
````
---
title: Tiêu đề bài
---
Đoạn mở đầu (trước tiêu đề ## đầu tiên).

## 1. Tiêu đề mục            ← tự vào mục lục
Văn bản có **in đậm**, *nghiêng*, `code`, [liên kết](c-for.html), phím [[Ctrl]].

- gạch đầu dòng
1. đánh số

| Cột 1 | Cột 2 |
|---|---|
| a | b |             (viết \| để có dấu | trong ô)

```c                         ← code được kiểm tra: biên dịch + chạy + so OUTPUT
...
```
```input                     ← dữ liệu nhập (tùy chọn), đặt giữa code và output
3 5
```
```output
8
```

```c norun                   ← chỉ biên dịch (dùng rand, in địa chỉ…)
```output sample             ← OUTPUT "ví dụ", không so sánh
```c snippet                 ← đoạn code lẻ, không kiểm tra

:::note Tiêu đề    (hoặc :::tip, :::warn)
Nội dung hộp lưu ý
:::

:::exercise Bài 1 [Dễ]: Đề bài     ← nhãn độ khó: [Dễ], [Trung bình], [Khó]
Mô tả đề bài.
```input                     ← ví dụ của đề
3 5
```
```output
8
```
:::solution
```c                         ← lời giải: tự chạy với ví dụ của đề để kiểm tra
...
```
```test                      ← test ẩn (không hiện trên web): input, dòng ---, output
10 20
---
30
```
:::
:::
````
Trong file `.md` viết thẳng `#include <stdio.h>`, không cần `&lt;`.
