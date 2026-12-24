---
title: Hàm qsort()
---
Thư viện `stdlib.h` có sẵn hàm `qsort` để sắp xếp mảng **bất kỳ kiểu nào**, rất nhanh (trung bình O(n log n)). Bạn chỉ cần viết hàm so sánh.

## 1. Cú pháp
```c snippet
void qsort(void *mang, size_t so_phan_tu, size_t kich_thuoc_phan_tu,
           int (*so_sanh)(const void *, const void *));
```
Hàm so sánh nhận con trỏ tới hai phần tử a, b và trả về:
- số **âm** nếu a đứng trước b,
- **0** nếu bằng nhau,
- số **dương** nếu a đứng sau b.

## 2. Sắp xếp số nguyên tăng dần
```c
#include <stdio.h>
#include <stdlib.h>

int tangDan(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int main() {
    int a[] = {5, -1, 8, 3, 0, 7};
    int n = sizeof(a) / sizeof(a[0]);
    qsort(a, n, sizeof(int), tangDan);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
-1 0 3 5 7 8
```
:::warn Đừng viết `return x - y;`
Với số lớn (ví dụ x = 2 tỷ, y = -2 tỷ), phép trừ bị tràn `int` và cho kết quả sai. Cách `(x > y) - (x < y)` luôn an toàn.
:::

## 3. Giảm dần và tiêu chí tùy chỉnh
```c
#include <stdio.h>
#include <stdlib.h>

int giamDan(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x < y) - (x > y);
}

// chẵn đứng trước lẻ, cùng loại thì tăng dần
int chanTruoc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    if (x % 2 != y % 2) return (x % 2 == 0) ? -1 : 1;
    return (x > y) - (x < y);
}

void in(int a[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
}

int main() {
    int a[] = {4, 9, 1, 6, 3, 8};
    qsort(a, 6, sizeof(int), giamDan);
    in(a, 6);
    qsort(a, 6, sizeof(int), chanTruoc);
    in(a, 6);
    return 0;
}
```
```output
9 8 6 4 3 1 
4 6 8 1 3 9 
```

## 4. Sắp xếp số thực và ký tự
```c
#include <stdio.h>
#include <stdlib.h>

int soThuc(const void *a, const void *b) {
    double x = *(const double *)a, y = *(const double *)b;
    return (x > y) - (x < y);
}

int kyTu(const void *a, const void *b) {
    return *(const char *)a - *(const char *)b;
}

int main() {
    double d[] = {2.5, -1.2, 3.14, 0.5};
    qsort(d, 4, sizeof(double), soThuc);
    for (int i = 0; i < 4; i++) printf("%.2f ", d[i]);
    printf("\n");
    char s[] = "codeviet";
    qsort(s, 8, sizeof(char), kyTu);
    printf("%s\n", s);
    return 0;
}
```
```output
-1.20 0.50 2.50 3.14 
cdeeiotv
```
Với `char` thì phép trừ an toàn vì giá trị nhỏ. Sắp xếp mảng struct xem bài [Sắp xếp mảng cấu trúc](c-sap-xep-struct.html).
