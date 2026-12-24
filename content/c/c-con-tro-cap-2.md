---
title: Con trỏ cấp 2
---
Con trỏ cũng là một biến, nên nó cũng có địa chỉ. **Con trỏ cấp 2** (con trỏ trỏ tới con trỏ) là biến lưu địa chỉ của một con trỏ khác.

## 1. Khai báo
```c
#include <stdio.h>

int main() {
    int x = 5;
    int *p = &x;      // p trỏ tới x
    int **pp = &p;    // pp trỏ tới p

    printf("x    = %d\n", x);
    printf("*p   = %d\n", *p);
    printf("**pp = %d\n", **pp);
    **pp = 100;       // thay đổi x thông qua pp
    printf("x    = %d\n", x);
    printf("%d\n", *pp == &x);
    return 0;
}
```
```output
x    = 5
*p   = 5
**pp = 5
x    = 100
1
```
Sơ đồ:
```text
pp ──> p ──> x = 100
```
- `pp`: địa chỉ của p
- `*pp`: giá trị của p, chính là địa chỉ của x
- `**pp`: giá trị của x

## 2. Ứng dụng: hàm thay đổi con trỏ
Muốn hàm thay đổi một biến `int`, ta truyền `int *`. Tương tự, muốn hàm thay đổi một **con trỏ**, ta phải truyền `int **`.
```c
#include <stdio.h>

int a = 1, b = 2;

void chonBien(int **p, int chon) {
    if (chon == 1) *p = &a;
    else *p = &b;
}

int main() {
    int *p = NULL;
    chonBien(&p, 2);
    printf("%d\n", *p);
    chonBien(&p, 1);
    printf("%d\n", *p);
    return 0;
}
```
```output
2
1
```
Ứng dụng thực tế phổ biến là hàm cấp phát bộ nhớ cho con trỏ bên ngoài (xem bài [cấp phát động](c-cap-phat-dong.html)).

## 3. Ứng dụng: mảng 2 chiều động
Con trỏ cấp 2 thường được dùng để tạo ma trận có kích thước chỉ biết lúc chạy:
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 3, m = 4;
    int **a = malloc(n * sizeof(int *));
    for (int i = 0; i < n; i++) a[i] = malloc(m * sizeof(int));

    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) a[i][j] = i * m + j;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) printf("%3d", a[i][j]);
        printf("\n");
    }

    for (int i = 0; i < n; i++) free(a[i]);
    free(a);
    return 0;
}
```
```output
  0  1  2  3
  4  5  6  7
  8  9 10 11
```
:::tip
Hàm `main` dạng `int main(int argc, char **argv)` cũng dùng con trỏ cấp 2: `argv` là mảng các chuỗi tham số dòng lệnh.
:::
