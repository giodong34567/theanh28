---
title: Bài tập mảng 1 chiều P1
---
Các bài tập cơ bản về mảng: đếm, tính tổng, tìm lớn nhất, kiểm tra tính chất. Đây là những kỹ thuật sẽ dùng đi dùng lại trong mọi bài toán mảng.

## 1. Đếm số nguyên tố trong mảng
```c
#include <stdio.h>

int nguyenTo(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main() {
    int a[] = {2, 4, 7, 9, 11, 15, 17};
    int n = 7, dem = 0;
    for (int i = 0; i < n; i++)
        if (nguyenTo(a[i])) dem++;
    printf("%d\n", dem);
    return 0;
}
```
```output
4
```

## 2. Lớn nhất và lớn thứ hai
Duyệt một lần, luôn giữ `max1` (lớn nhất) và `max2` (lớn thứ hai, khác max1):
```c
#include <stdio.h>
#include <limits.h>

int main() {
    int a[] = {5, 9, 3, 9, 7, 1};
    int n = 6;
    int max1 = INT_MIN, max2 = INT_MIN;
    for (int i = 0; i < n; i++) {
        if (a[i] > max1) {
            max2 = max1;
            max1 = a[i];
        } else if (a[i] < max1 && a[i] > max2) {
            max2 = a[i];
        }
    }
    printf("max1 = %d, max2 = %d\n", max1, max2);
    return 0;
}
```
```output
max1 = 9, max2 = 7
```
:::tip INT_MIN và INT_MAX
Thư viện `limits.h` có hằng `INT_MIN`, `INT_MAX` (giá trị nhỏ nhất, lớn nhất của `int`), rất tiện để khởi tạo khi tìm max/min.
:::

## 3. Kiểm tra mảng tăng dần
```c
#include <stdio.h>

int tangDan(int a[], int n) {
    for (int i = 1; i < n; i++)
        if (a[i] <= a[i - 1]) return 0;
    return 1;
}

int main() {
    int a[] = {1, 3, 5, 8};
    int b[] = {1, 3, 3, 8};
    printf("%d %d\n", tangDan(a, 4), tangDan(b, 4));
    return 0;
}
```
```output
1 0
```

## 4. Kiểm tra mảng đối xứng
```c
#include <stdio.h>

int doiXung(int a[], int n) {
    for (int i = 0; i < n / 2; i++)
        if (a[i] != a[n - 1 - i]) return 0;
    return 1;
}

int main() {
    int a[] = {1, 2, 3, 2, 1};
    int b[] = {1, 2, 2, 3};
    printf("%d %d\n", doiXung(a, 5), doiXung(b, 4));
    return 0;
}
```
```output
1 0
```

## 5. Đảo ngược mảng
```c
#include <stdio.h>

int main() {
    int a[] = {1, 2, 3, 4, 5, 6};
    int n = 6;
    for (int i = 0, j = n - 1; i < j; i++, j--) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
6 5 4 3 2 1
```

## 6. Tự luyện
:::exercise Bài 1: Tính trung bình cộng các số dương trong mảng (2 chữ số thập phân). Nếu không có số dương, in "NONE".
:::solution
```c
#include <stdio.h>

int main() {
    int a[] = {-3, 4, 0, 7, -1, 8};
    int n = 6, dem = 0, tong = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > 0) { tong += a[i]; dem++; }
    if (dem == 0) printf("NONE\n");
    else printf("%.2f\n", (double)tong / dem);
    return 0;
}
```
```output
6.33
```
:::
:::
