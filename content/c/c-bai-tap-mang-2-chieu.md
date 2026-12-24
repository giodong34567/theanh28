---
title: Các dạng bài tập mảng 2 chiều
---
Tổng hợp những dạng bài phổ biến nhất với mảng 2 chiều: tìm kiếm, đếm theo điều kiện, xét ô kề, sắp xếp hàng.

## 1. Tìm hàng có tổng lớn nhất
```c
#include <stdio.h>

int main() {
    int a[3][4] = {{1, 2, 3, 4}, {9, 0, 9, 1}, {5, 5, 5, 0}};
    int best = -1, tongMax = -1000000;
    for (int i = 0; i < 3; i++) {
        int s = 0;
        for (int j = 0; j < 4; j++) s += a[i][j];
        if (s > tongMax) { tongMax = s; best = i; }
    }
    printf("Hang %d, tong = %d\n", best, tongMax);
    return 0;
}
```
```output
Hang 1, tong = 19
```

## 2. Đếm ô lớn hơn tất cả các ô kề
Dùng hai mảng hướng `dx`, `dy` để duyệt 4 ô kề (trên, dưới, trái, phải) gọn gàng:
```c
#include <stdio.h>

int main() {
    int n = 3, m = 3;
    int a[3][3] = {{5, 1, 4}, {2, 3, 2}, {6, 1, 7}};
    int dx[] = {-1, 1, 0, 0};
    int dy[] = {0, 0, -1, 1};
    int dem = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int ok = 1;
            for (int k = 0; k < 4; k++) {
                int x = i + dx[k], y = j + dy[k];
                if (x >= 0 && x < n && y >= 0 && y < m && a[x][y] >= a[i][j]) ok = 0;
            }
            if (ok) { printf("(%d,%d)=%d\n", i, j, a[i][j]); dem++; }
        }
    printf("Co %d o\n", dem);
    return 0;
}
```
```output
(0,0)=5
(0,2)=4
(1,1)=3
(2,0)=6
(2,2)=7
Co 5 o
```
:::tip Kiểm tra biên
Điều kiện `x >= 0 && x < n && y >= 0 && y < m` đảm bảo không truy cập ra ngoài mảng ở các ô nằm trên mép.
:::

## 3. Sắp xếp từng hàng tăng dần
```c
#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) {
    return *(const int *)a - *(const int *)b;
}

int main() {
    int a[2][5] = {{5, 3, 9, 1, 4}, {8, 2, 7, 6, 0}};
    for (int i = 0; i < 2; i++) qsort(a[i], 5, sizeof(int), cmp);
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 5; j++) printf("%d ", a[i][j]);
        printf("\n");
    }
    return 0;
}
```
```output
1 3 4 5 9 
0 2 6 7 8 
```
Mỗi hàng `a[i]` là một mảng 1 chiều nên có thể truyền thẳng vào `qsort`.

## 4. Đếm số nguyên tố trên mỗi hàng
```c
#include <stdio.h>

int nt(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0;
    return 1;
}

int main() {
    int a[3][4] = {{2, 4, 5, 6}, {7, 11, 13, 1}, {8, 9, 10, 12}};
    for (int i = 0; i < 3; i++) {
        int dem = 0;
        for (int j = 0; j < 4; j++) dem += nt(a[i][j]);
        printf("Hang %d: %d\n", i, dem);
    }
    return 0;
}
```
```output
Hang 0: 2
Hang 1: 3
Hang 2: 0
```

## 5. Tự luyện
:::exercise Bài 1: Tìm giá trị nhỏ nhất của mỗi cột.
:::solution
```c
#include <stdio.h>

int main() {
    int a[3][3] = {{4, 9, 2}, {3, 5, 7}, {8, 1, 6}};
    for (int j = 0; j < 3; j++) {
        int mn = a[0][j];
        for (int i = 1; i < 3; i++) if (a[i][j] < mn) mn = a[i][j];
        printf("%d ", mn);
    }
    printf("\n");
    return 0;
}
```
```output
3 1 2
```
:::
:::
