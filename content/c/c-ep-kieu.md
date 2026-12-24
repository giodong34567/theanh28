---
title: Ép kiểu dữ liệu
---
Ép kiểu (type casting) là chuyển một giá trị từ kiểu này sang kiểu khác. C có hai loại: ép kiểu **ngầm định** (tự động) và ép kiểu **tường minh** (do lập trình viên chỉ định).

## 1. Ép kiểu ngầm định
Khi một biểu thức có nhiều kiểu khác nhau, C tự chuyển kiểu "nhỏ" sang kiểu "lớn" hơn theo thứ tự: `char` → `int` → `long long` → `float` → `double`.
```c
#include <stdio.h>

int main() {
    int a = 5;
    double b = 2.5;
    double tong = a + b;     // a được chuyển sang double
    int c = 3.99;            // phần thập phân bị cắt bỏ
    char ch = 'a';
    int ma = ch;             // char -> int
    printf("%.1f\n", tong);
    printf("%d\n", c);
    printf("%d\n", ma);
    return 0;
}
```
```output
7.5
3
97
```
:::warn Mất dữ liệu
Gán số thực cho biến nguyên sẽ **cắt bỏ** phần thập phân (không làm tròn): `3.99` thành `3`, `-3.99` thành `-3`.
:::

## 2. Ép kiểu tường minh
Cú pháp: `(kiểu_mới) biểu_thức`. Trường hợp hay dùng nhất là **chia lấy kết quả thực** giữa hai số nguyên:
```c
#include <stdio.h>

int main() {
    int tong = 17, n = 4;
    printf("Sai : %f\n", (double)(tong / n));
    printf("Dung: %f\n", (double)tong / n);
    return 0;
}
```
```output
Sai : 4.000000
Dung: 4.250000
```
Ở dòng "Sai", phép chia `17 / 4` giữa hai số nguyên cho ra `4` trước rồi mới ép kiểu. Ở dòng "Đúng", `tong` được ép sang `double` trước nên phép chia là chia số thực.

## 3. Làm tròn số
```c
#include <stdio.h>
#include <math.h>

int main() {
    double x = 7.6;
    printf("Cat bo  : %d\n", (int)x);
    printf("Lam tron: %d\n", (int)round(x));
    printf("Lam tron 2.5: %.0f\n", round(2.5));
    return 0;
}
```
```output
Cat bo  : 7
Lam tron: 8
Lam tron 2.5: 3
```

## 4. Ép kiểu với ký tự
```c
#include <stdio.h>

int main() {
    char c = '7';
    int so = c - '0';        // chuyển ký tự số thành số
    char kt = (char)(65 + 2);
    printf("%d\n", so * 2);
    printf("%c\n", kt);
    return 0;
}
```
```output
14
C
```

## 5. Bài tập
:::exercise Bài 1: Nhập 3 số nguyên, in ra trung bình cộng với 2 chữ số thập phân.
:::solution
```c
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%.2f\n", (double)(a + b + c) / 3);
    return 0;
}
```
```input
4 5 7
```
```output
5.33
```
:::
:::
