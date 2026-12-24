---
title: Bài tập về dãy số
---
Các bài toán về **dãy con liên tiếp** và quan hệ giữa các phần tử kề nhau, rất hay gặp trong đề thi.

## 1. Dãy con tăng liên tiếp dài nhất
```c
#include <stdio.h>

int main() {
    int a[] = {1, 2, 5, 3, 4, 6, 8, 2};
    int n = 8;
    int dai = 1, tot = 1, batDau = 0, kq = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > a[i - 1]) {
            dai++;
        } else {
            dai = 1;
            batDau = i;
        }
        if (dai > tot) { tot = dai; kq = batDau; }
    }
    printf("Do dai: %d\n", tot);
    for (int i = kq; i < kq + tot; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
Do dai: 4
3 4 6 8
```

## 2. Đếm số "đỉnh"
Phần tử là đỉnh nếu lớn hơn cả hai phần tử kề bên:
```c
#include <stdio.h>

int main() {
    int a[] = {1, 3, 2, 5, 4, 6, 1};
    int n = 7, dem = 0;
    for (int i = 1; i < n - 1; i++)
        if (a[i] > a[i - 1] && a[i] > a[i + 1]) {
            printf("%d ", a[i]);
            dem++;
        }
    printf("\nCo %d dinh\n", dem);
    return 0;
}
```
```output
3 5 6 
Co 3 dinh
```

## 3. Kiểm tra cấp số cộng
```c
#include <stdio.h>

int capSoCong(int a[], int n) {
    if (n < 2) return 1;
    int d = a[1] - a[0];
    for (int i = 2; i < n; i++)
        if (a[i] - a[i - 1] != d) return 0;
    return 1;
}

int main() {
    int a[] = {3, 7, 11, 15, 19};
    int b[] = {1, 2, 4, 8};
    printf("%d %d\n", capSoCong(a, 5), capSoCong(b, 4));
    return 0;
}
```
```output
1 0
```

## 4. Đoạn con có tổng bằng S (hai con trỏ)
Với dãy số **dương**, dùng hai chỉ số `l` và `r` để giữ một "cửa sổ" có tổng không vượt quá S:
```c
#include <stdio.h>

int main() {
    int a[] = {1, 4, 20, 3, 10, 5};
    int n = 6, S = 33;
    int l = 0, tong = 0, timThay = 0;
    for (int r = 0; r < n; r++) {
        tong += a[r];
        while (tong > S && l <= r) tong -= a[l++];
        if (tong == S) {
            printf("Doan [%d, %d]\n", l, r);
            timThay = 1;
            break;
        }
    }
    if (!timThay) printf("Khong co\n");
    return 0;
}
```
```output
Doan [2, 4]
```
:::tip Kỹ thuật hai con trỏ
Mỗi phần tử được thêm vào và bỏ ra khỏi cửa sổ nhiều nhất một lần, nên độ phức tạp chỉ là O(n) thay vì O(n²).
:::

## 5. Tự luyện
:::exercise Bài 1: Tìm độ dài dãy con liên tiếp dài nhất gồm toàn số chẵn. Ví dụ `2 4 1 6 8 10 3` có dãy dài nhất là `6 8 10` (độ dài 3).
:::solution
```c
#include <stdio.h>

int main() {
    int a[] = {2, 4, 1, 6, 8, 10, 3};
    int n = 7, dai = 0, tot = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) dai++;
        else dai = 0;
        if (dai > tot) tot = dai;
    }
    printf("%d\n", tot);
    return 0;
}
```
```output
3
```
:::
:::
