---
title: Mảng 1 chiều
---
**Mảng** là tập hợp nhiều phần tử **cùng kiểu**, nằm liên tiếp trong bộ nhớ và truy cập qua **chỉ số**. Thay vì khai báo 100 biến, ta dùng một mảng 100 phần tử.

## 1. Khai báo mảng
```c snippet
int a[5];                       // 5 số nguyên, giá trị rác
int b[5] = {1, 2, 3, 4, 5};     // khởi tạo đầy đủ
int c[5] = {1, 2};              // các phần tử còn lại = 0
int d[] = {7, 8, 9};            // tự tính kích thước = 3
int e[100] = {0};               // tất cả bằng 0
```
Chỉ số bắt đầu từ **0**: mảng n phần tử có chỉ số từ `0` đến `n - 1`.

## 2. Nhập và xuất mảng
```c
#include <stdio.h>

int main() {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    for (int i = 0; i < n; i++) {
        printf("a[%d] = %d\n", i, a[i]);
    }
    return 0;
}
```
```input
4
10 20 30 40
```
```output
a[0] = 10
a[1] = 20
a[2] = 30
a[3] = 40
```
:::warn Truy cập ngoài mảng
C **không** kiểm tra chỉ số. Truy cập `a[n]` hoặc `a[-1]` vẫn biên dịch được nhưng đọc/ghi vào vùng nhớ khác, gây kết quả sai hoặc crash. Đây là một trong những lỗi nguy hiểm nhất trong C.
:::

## 3. Các thao tác cơ bản
```c
#include <stdio.h>

int main() {
    int a[] = {5, -2, 9, 0, 7, 3};
    int n = sizeof(a) / sizeof(a[0]);    // số phần tử
    int tong = 0, max = a[0], min = a[0], viTriMax = 0;
    for (int i = 0; i < n; i++) {
        tong += a[i];
        if (a[i] > max) { max = a[i]; viTriMax = i; }
        if (a[i] < min) min = a[i];
    }
    printf("n = %d\n", n);
    printf("Tong = %d\n", tong);
    printf("Max = %d tai vi tri %d\n", max, viTriMax);
    printf("Min = %d\n", min);
    return 0;
}
```
```output
n = 6
Tong = 22
Max = 9 tai vi tri 2
Min = -2
```

## 4. Truyền mảng vào hàm
Khi truyền mảng vào hàm, C truyền **địa chỉ** của mảng, nên hàm **có thể thay đổi** phần tử của mảng gốc. Cần truyền thêm số phần tử.
```c
#include <stdio.h>

void nhanDoi(int a[], int n) {
    for (int i = 0; i < n; i++) a[i] *= 2;
}

void inMang(int a[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
}

int main() {
    int a[] = {1, 2, 3, 4};
    nhanDoi(a, 4);
    inMang(a, 4);
    return 0;
}
```
```output
2 4 6 8
```

## 5. Bài tập
:::exercise Bài 1: Nhập mảng n số nguyên, in ra các số chẵn theo thứ tự ngược lại.
:::solution
```c
#include <stdio.h>

int main() {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = n - 1; i >= 0; i--)
        if (a[i] % 2 == 0) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```input
6
1 4 7 8 10 3
```
```output
10 8 4
```
:::
:::
