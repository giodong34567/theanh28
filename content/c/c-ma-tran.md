---
title: Ma trận và mảng 2 chiều
---
Ma trận là bảng số gồm n hàng, m cột, được lưu tự nhiên bằng mảng 2 chiều. Bài này đi qua các khái niệm về **ma trận vuông**: đường chéo, tam giác, chuyển vị, đối xứng.

## 1. Đường chéo
Với ma trận vuông cấp n:
- **Đường chéo chính**: các ô có `i == j`.
- **Đường chéo phụ**: các ô có `i + j == n - 1`.

```c
#include <stdio.h>

int main() {
    int n = 4;
    int a[4][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}, {13, 14, 15, 16}};
    int chinh = 0, phu = 0;
    for (int i = 0; i < n; i++) {
        chinh += a[i][i];
        phu += a[i][n - 1 - i];
    }
    printf("Cheo chinh: %d\n", chinh);
    printf("Cheo phu: %d\n", phu);
    return 0;
}
```
```output
Cheo chinh: 34
Cheo phu: 34
```

## 2. Tam giác trên và tam giác dưới
- Tam giác **trên** đường chéo chính: `j > i`.
- Tam giác **dưới**: `j < i`.

```c
#include <stdio.h>

int main() {
    int n = 3;
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int tren = 0, duoi = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            if (j > i) tren += a[i][j];
            else if (j < i) duoi += a[i][j];
        }
    printf("Tren: %d, Duoi: %d\n", tren, duoi);
    return 0;
}
```
```output
Tren: 11, Duoi: 19
```

## 3. Ma trận chuyển vị
Ma trận chuyển vị B của A (cỡ n × m) có cỡ m × n với `B[j][i] = A[i][j]`, tức là đổi hàng thành cột:
```c
#include <stdio.h>

int main() {
    int n = 2, m = 3;
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int b[3][2];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) b[j][i] = a[i][j];
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) printf("%d ", b[i][j]);
        printf("\n");
    }
    return 0;
}
```
```output
1 4 
2 5 
3 6 
```

## 4. Ma trận đối xứng
Ma trận vuông đối xứng nếu `a[i][j] == a[j][i]` với mọi i, j:
```c
#include <stdio.h>

int doiXung(int a[][10], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i][j] != a[j][i]) return 0;
    return 1;
}

int main() {
    int a[10][10] = {{1, 7, 3}, {7, 4, 5}, {3, 5, 6}};
    int b[10][10] = {{1, 2}, {3, 4}};
    printf("%d %d\n", doiXung(a, 3), doiXung(b, 2));
    return 0;
}
```
```output
1 0
```

## 5. Ma trận đơn vị
```c
#include <stdio.h>

int main() {
    int n = 4;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%d ", i == j ? 1 : 0);
        printf("\n");
    }
    return 0;
}
```
```output
1 0 0 0 
0 1 0 0 
0 0 1 0 
0 0 0 1 
```
