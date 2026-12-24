---
title: Mảng 2 chiều
---
**Mảng 2 chiều** là mảng của các mảng, thường được hình dung như một **bảng** gồm các hàng và cột. Nó được dùng để biểu diễn ma trận, bàn cờ, bản đồ, ảnh…

## 1. Khai báo
```c snippet
int a[3][4];                    // 3 hàng, 4 cột
int b[2][3] = {{1, 2, 3},
               {4, 5, 6}};      // khởi tạo theo từng hàng
int c[10][10] = {0};            // tất cả bằng 0
```
Phần tử ở hàng i, cột j là `a[i][j]`, với i từ 0 đến số_hàng - 1 và j từ 0 đến số_cột - 1.

## 2. Nhập và xuất
```c
#include <stdio.h>

int main() {
    int n, m, a[100][100];
    scanf("%d %d", &n, &m);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            scanf("%d", &a[i][j]);

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) printf("%4d", a[i][j]);
        printf("\n");
    }
    return 0;
}
```
```input
2 3
1 2 3
40 50 60
```
```output
   1   2   3
  40  50  60
```

## 3. Lưu trong bộ nhớ
Các phần tử được lưu **liên tiếp theo từng hàng**: hàng 0, rồi hàng 1, rồi hàng 2… Vì vậy duyệt theo hàng (vòng ngoài là i) nhanh hơn duyệt theo cột.

## 4. Tổng mỗi hàng, mỗi cột
```c
#include <stdio.h>

int main() {
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    for (int i = 0; i < 3; i++) {
        int s = 0;
        for (int j = 0; j < 3; j++) s += a[i][j];
        printf("Hang %d: %d\n", i, s);
    }
    for (int j = 0; j < 3; j++) {
        int s = 0;
        for (int i = 0; i < 3; i++) s += a[i][j];
        printf("Cot %d: %d\n", j, s);
    }
    return 0;
}
```
```output
Hang 0: 6
Hang 1: 15
Hang 2: 24
Cot 0: 12
Cot 1: 15
Cot 2: 18
```

## 5. Truyền mảng 2 chiều vào hàm
Phải ghi rõ **số cột** trong khai báo tham số:
```c
#include <stdio.h>

int timMax(int a[][100], int n, int m) {
    int mx = a[0][0];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (a[i][j] > mx) mx = a[i][j];
    return mx;
}

int main() {
    int a[100][100] = {{3, 8, 1}, {9, 2, 7}};
    printf("%d\n", timMax(a, 2, 3));
    return 0;
}
```
```output
9
```
:::warn Khai báo mảng lớn
Mảng `int a[1000][1000]` chiếm khoảng 4 MB. Khai báo trong hàm có thể làm tràn stack, nên khai báo **toàn cục** hoặc dùng cấp phát động.
:::
