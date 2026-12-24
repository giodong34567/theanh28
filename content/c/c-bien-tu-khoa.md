---
title: Biến và từ khóa
---
**Biến** là một vùng nhớ có tên, dùng để lưu dữ liệu trong lúc chương trình chạy. Bài này hướng dẫn khai báo biến, quy tắc đặt tên và các từ khóa của C.

## 1. Khai báo biến
Cú pháp: `kiểu_dữ_liệu tên_biến;` hoặc khai báo kèm giá trị ban đầu.
```c
#include <stdio.h>

int main() {
    int tuoi = 18;
    double chieuCao = 1.72;
    char gioiTinh = 'M';
    int a, b = 5, c = 10;   // khai báo nhiều biến cùng kiểu

    a = b + c;              // gán giá trị mới
    printf("Tuoi: %d\n", tuoi);
    printf("Chieu cao: %.2f\n", chieuCao);
    printf("Gioi tinh: %c\n", gioiTinh);
    printf("a = %d\n", a);
    return 0;
}
```
```output
Tuoi: 18
Chieu cao: 1.72
Gioi tinh: M
a = 15
```
:::warn Biến chưa khởi tạo
Biến cục bộ khai báo mà không gán giá trị sẽ chứa **giá trị rác** (bất kỳ). Hãy luôn gán giá trị ban đầu trước khi dùng.
:::

## 2. Quy tắc đặt tên biến
- Chỉ gồm chữ cái (a-z, A-Z), chữ số (0-9) và dấu gạch dưới `_`.
- Không được bắt đầu bằng chữ số: `1abc` là sai.
- Không chứa khoảng trắng hoặc ký tự đặc biệt: `diem tb`, `so-luong` là sai.
- Không trùng với từ khóa.
- Phân biệt hoa thường: `sum`, `Sum`, `SUM` là ba biến khác nhau.

:::tip Đặt tên dễ hiểu
Dùng `tongDiem` hay `tong_diem` thay vì `x`, `t1`. Tên tốt giúp code tự giải thích.
:::

## 3. Hằng số với `const`
Biến khai báo với `const` không thể thay đổi sau khi khởi tạo:
```c
#include <stdio.h>

int main() {
    const double PI = 3.14159;
    double r = 2;
    printf("Dien tich: %.2f\n", PI * r * r);
    // PI = 3;  <- lỗi biên dịch: không thể gán cho hằng
    return 0;
}
```
```output
Dien tich: 12.57
```

## 4. Từ khóa trong C
Từ khóa là những từ dành riêng của ngôn ngữ, không được dùng làm tên biến. Một số từ khóa thường gặp:

| Nhóm | Từ khóa |
|---|---|
| Kiểu dữ liệu | `int`, `char`, `float`, `double`, `long`, `short`, `unsigned`, `signed`, `void` |
| Điều khiển | `if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `goto`, `return` |
| Kiểu tự định nghĩa | `struct`, `union`, `enum`, `typedef` |
| Khác | `const`, `static`, `extern`, `sizeof`, `volatile`, `register`, `auto` |

## 5. Bài tập
:::exercise Bài 1: Tên biến nào hợp lệ? `_count`, `2nd`, `tong so`, `diemTB`, `int`, `so_luong1`
:::solution Xem đáp án
Hợp lệ: `_count`, `diemTB`, `so_luong1`. Không hợp lệ: `2nd` (bắt đầu bằng số), `tong so` (có khoảng trắng), `int` (từ khóa).
:::
:::
:::exercise Bài 2: Viết chương trình hoán đổi giá trị hai biến a = 3, b = 7 rồi in ra.
:::solution
```c
#include <stdio.h>

int main() {
    int a = 3, b = 7;
    int tmp = a;
    a = b;
    b = tmp;
    printf("a = %d, b = %d\n", a, b);
    return 0;
}
```
```output
a = 7, b = 3
```
:::
:::
