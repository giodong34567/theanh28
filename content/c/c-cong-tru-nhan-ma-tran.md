---
title: Cộng, trừ, nhân 2 ma trận
---
Các phép toán cơ bản trên ma trận, nền tảng của đồ họa máy tính, xử lý ảnh và trí tuệ nhân tạo.

## 1. Cộng và trừ ma trận
Hai ma trận phải **cùng kích thước**. Kết quả cộng/trừ từng ô tương ứng: `C[i][j] = A[i][j] ± B[i][j]`.
```c
#include <stdio.h>

int main() {
    int n = 2, m = 3;
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int b[2][3] = {{6, 5, 4}, {3, 2, 1}};
    printf("A + B:\n");
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) printf("%3d", a[i][j] + b[i][j]);
        printf("\n");
    }
    printf("A - B:\n");
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) printf("%3d", a[i][j] - b[i][j]);
        printf("\n");
    }
    return 0;
}
```
```output
A + B:
  7  7  7
  7  7  7
A - B:
 -5 -3 -1
  1  3  5
```

## 2. Nhân ma trận
Ma trận A cỡ **n × m** nhân với B cỡ **m × p** được C cỡ **n × p** (số cột của A phải bằng số hàng của B):

`C[i][j] = A[i][0]·B[0][j] + A[i][1]·B[1][j] + ... + A[i][m-1]·B[m-1][j]`

Tức là ô `C[i][j]` bằng tích vô hướng của **hàng i của A** với **cột j của B**.
```c
#include <stdio.h>

int main() {
    int n = 2, m = 3, p = 2;
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int b[3][2] = {{7, 8}, {9, 10}, {11, 12}};
    int c[2][2] = {0};
    for (int i = 0; i < n; i++)
        for (int j = 0; j < p; j++)
            for (int k = 0; k < m; k++)
                c[i][j] += a[i][k] * b[k][j];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < p; j++) printf("%5d", c[i][j]);
        printf("\n");
    }
    return 0;
}
```
```output
   58   64
  139  154
```
Ví dụ: `C[0][0] = 1·7 + 2·9 + 3·11 = 58`.

:::warn Nhân ma trận không giao hoán
Nói chung A × B ≠ B × A, thậm chí B × A có thể không tồn tại khi kích thước không khớp.
:::

## 3. Lũy thừa ma trận
Ứng dụng thú vị: lũy thừa của ma trận `[[1, 1], [1, 0]]` sinh ra số Fibonacci.
```c
#include <stdio.h>

void nhan(long long a[2][2], long long b[2][2], long long c[2][2]) {
    long long t[2][2] = {{0}};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            for (int k = 0; k < 2; k++) t[i][j] += a[i][k] * b[k][j];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++) c[i][j] = t[i][j];
}

int main() {
    long long m[2][2] = {{1, 1}, {1, 0}};
    long long kq[2][2] = {{1, 0}, {0, 1}};   // ma trận đơn vị
    for (int i = 0; i < 10; i++) nhan(kq, m, kq);
    printf("F(10) = %lld\n", kq[0][1]);
    return 0;
}
```
```output
F(10) = 55
```

## 4. Bài tập
:::exercise Bài 1: Nhập ma trận vuông A cấp n, tính A².
:::solution
```c
#include <stdio.h>

int main() {
    int n, a[10][10], c[10][10] = {{0}};
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            for (int k = 0; k < n; k++) c[i][j] += a[i][k] * a[k][j];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%d ", c[i][j]);
        printf("\n");
    }
    return 0;
}
```
```input
2
1 2
3 4
```
```output
7 10
15 22
```
:::
:::
