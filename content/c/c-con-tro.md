---
title: Lý thuyết con trỏ
---
**Con trỏ** (pointer) là biến dùng để lưu **địa chỉ bộ nhớ** của một biến khác. Đây là khái niệm quan trọng và đặc trưng nhất của C.

## 1. Địa chỉ của biến
Mỗi biến nằm ở một vị trí trong bộ nhớ, gọi là **địa chỉ**. Toán tử `&` lấy địa chỉ của biến:
```c norun
#include <stdio.h>

int main() {
    int x = 10;
    printf("Gia tri: %d\n", x);
    printf("Dia chi: %p\n", (void *)&x);
    return 0;
}
```
```output sample
Gia tri: 10
Dia chi: 0x7ffd5e8c3a4c
```
Địa chỉ được in ở hệ 16 và mỗi lần chạy có thể khác nhau.

## 2. Khai báo và sử dụng con trỏ
```c snippet
kiểu *tên_con_trỏ;
```
- `p = &x;`: cho con trỏ p **trỏ tới** x (lưu địa chỉ của x).
- `*p`: truy cập **giá trị** tại địa chỉ mà p đang trỏ tới (gọi là giải tham chiếu).

```c
#include <stdio.h>

int main() {
    int x = 10;
    int *p = &x;
    printf("x = %d, *p = %d\n", x, *p);
    *p = 25;              // thay đổi x thông qua p
    printf("x = %d\n", x);
    int y = 7;
    p = &y;               // p chuyển sang trỏ tới y
    *p += 1;
    printf("y = %d\n", y);
    return 0;
}
```
```output
x = 10, *p = 10
x = 25
y = 8
```
:::note Hai nghĩa của dấu `*`
Trong khai báo `int *p`, dấu `*` nghĩa là "p là con trỏ". Trong biểu thức `*p = 25`, dấu `*` nghĩa là "giá trị tại nơi p trỏ tới".
:::

## 3. Con trỏ làm tham số hàm
Đây là ứng dụng quan trọng nhất: cho phép hàm **thay đổi biến bên ngoài** (truyền tham chiếu).
```c
#include <stdio.h>

void hoanVi(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

void tinh(int a, int b, int *tong, int *tich) {
    *tong = a + b;
    *tich = a * b;
}

int main() {
    int x = 3, y = 9;
    hoanVi(&x, &y);
    printf("x = %d, y = %d\n", x, y);
    int s, p;
    tinh(4, 5, &s, &p);
    printf("tong = %d, tich = %d\n", s, p);
    return 0;
}
```
```output
x = 9, y = 3
tong = 9, tich = 20
```
Bây giờ bạn đã hiểu vì sao `scanf("%d", &x)` cần dấu `&`: `scanf` cần địa chỉ để ghi giá trị vào biến x.

## 4. Con trỏ NULL
Con trỏ chưa trỏ tới đâu nên được gán `NULL`. Luôn kiểm tra trước khi dùng:
```c
#include <stdio.h>

int main() {
    int *p = NULL;
    if (p == NULL) printf("p chua tro toi dau\n");
    return 0;
}
```
```output
p chua tro toi dau
```
:::warn Lỗi nguy hiểm
Giải tham chiếu con trỏ `NULL` hoặc con trỏ chưa khởi tạo (`int *p; *p = 5;`) khiến chương trình bị crash (Segmentation fault).
:::

## 5. Bài tập
:::exercise Bài 1: Viết hàm `void chiaDu(int a, int b, int *thuong, int *du)` trả về thương và số dư của a chia b.
:::solution
```c
#include <stdio.h>

void chiaDu(int a, int b, int *thuong, int *du) {
    *thuong = a / b;
    *du = a % b;
}

int main() {
    int q, r;
    chiaDu(17, 5, &q, &r);
    printf("%d %d\n", q, r);
    return 0;
}
```
```output
3 2
```
:::
:::
