---
title: Ma trận xoắn ốc
---
Bài toán: điền các số 1, 2, 3, … vào ma trận n × m theo hình **xoắn ốc** chiều kim đồng hồ, bắt đầu từ góc trên bên trái. Đây là bài luyện kỹ năng xử lý chỉ số rất hay.

## 1. Ý tưởng: thu hẹp 4 biên
Giữ 4 biên: hàng trên `tren`, hàng dưới `duoi`, cột trái `trai`, cột phải `phai`. Mỗi vòng:
1. Đi từ trái sang phải theo hàng `tren`, rồi `tren++`.
2. Đi từ trên xuống dưới theo cột `phai`, rồi `phai--`.
3. Đi từ phải sang trái theo hàng `duoi`, rồi `duoi--`.
4. Đi từ dưới lên trên theo cột `trai`, rồi `trai++`.

Lặp cho tới khi các biên gặp nhau.

## 2. Cài đặt
```c
#include <stdio.h>

int main() {
    int n = 4, m = 5;
    int a[20][20];
    int tren = 0, duoi = n - 1, trai = 0, phai = m - 1, so = 1;
    while (tren <= duoi && trai <= phai) {
        for (int j = trai; j <= phai; j++) a[tren][j] = so++;
        tren++;
        for (int i = tren; i <= duoi; i++) a[i][phai] = so++;
        phai--;
        if (tren <= duoi) {
            for (int j = phai; j >= trai; j--) a[duoi][j] = so++;
            duoi--;
        }
        if (trai <= phai) {
            for (int i = duoi; i >= tren; i--) a[i][trai] = so++;
            trai++;
        }
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) printf("%3d", a[i][j]);
        printf("\n");
    }
    return 0;
}
```
```output
  1  2  3  4  5
 14 15 16 17  6
 13 20 19 18  7
 12 11 10  9  8
```
:::warn Hai câu lệnh if
Hai điều kiện `if (tren <= duoi)` và `if (trai <= phai)` rất quan trọng khi ma trận **không vuông**. Thiếu chúng, hàng hoặc cột ở giữa sẽ bị điền hai lần.
:::

## 3. Duyệt xoắn ốc một ma trận có sẵn
Cùng cách làm, nhưng thay vì gán số thì in phần tử ra:
```c
#include <stdio.h>

int main() {
    int n = 3, m = 3;
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int tren = 0, duoi = n - 1, trai = 0, phai = m - 1;
    while (tren <= duoi && trai <= phai) {
        for (int j = trai; j <= phai; j++) printf("%d ", a[tren][j]);
        tren++;
        for (int i = tren; i <= duoi; i++) printf("%d ", a[i][phai]);
        phai--;
        if (tren <= duoi) {
            for (int j = phai; j >= trai; j--) printf("%d ", a[duoi][j]);
            duoi--;
        }
        if (trai <= phai) {
            for (int i = duoi; i >= tren; i--) printf("%d ", a[i][trai]);
            trai++;
        }
    }
    printf("\n");
    return 0;
}
```
```output
1 2 3 6 9 8 7 4 5
```

## 4. Bài tập
:::exercise Bài 1: In ma trận n × n theo hình "rắn": hàng chẵn đi từ trái sang phải, hàng lẻ đi từ phải sang trái (đánh số từ 1).
:::solution
```c
#include <stdio.h>

int main() {
    int n = 4, a[10][10], so = 1;
    for (int i = 0; i < n; i++) {
        if (i % 2 == 0)
            for (int j = 0; j < n; j++) a[i][j] = so++;
        else
            for (int j = n - 1; j >= 0; j--) a[i][j] = so++;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%3d", a[i][j]);
        printf("\n");
    }
    return 0;
}
```
```output
  1  2  3  4
  8  7  6  5
  9 10 11 12
 16 15 14 13
```
:::
:::
