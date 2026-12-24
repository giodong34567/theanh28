---
title: Chèn và xóa phần tử
---
Mảng trong C có kích thước cố định, nên để chèn hay xóa phần tử ta phải tự **dịch chuyển** các phần tử còn lại và cập nhật số lượng n.

## 1. Chèn phần tử vào vị trí k
Dịch các phần tử từ vị trí k sang phải một ô (duyệt từ cuối về), rồi đặt giá trị mới vào vị trí k:
```c
#include <stdio.h>

void chen(int a[], int *n, int k, int x) {
    for (int i = *n; i > k; i--) a[i] = a[i - 1];
    a[k] = x;
    (*n)++;
}

void inMang(int a[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
}

int main() {
    int a[100] = {1, 2, 4, 5};
    int n = 4;
    chen(a, &n, 2, 3);     // chèn 3 vào vị trí 2
    inMang(a, n);
    chen(a, &n, 0, 0);     // chèn vào đầu
    chen(a, &n, n, 6);     // chèn vào cuối
    inMang(a, n);
    return 0;
}
```
```output
1 2 3 4 5 
0 1 2 3 4 5 6 
```
:::note Vì sao dùng `int *n`?
Hàm cần thay đổi số phần tử n của hàm `main`, nên ta truyền địa chỉ `&n` và dùng con trỏ. Xem thêm bài [Lý thuyết con trỏ](c-con-tro.html).
:::
:::warn Phải đủ chỗ
Mảng cần được khai báo đủ lớn (ở đây là 100) để còn chỗ cho phần tử mới.
:::

## 2. Xóa phần tử ở vị trí k
Dịch các phần tử phía sau sang trái một ô:
```c
#include <stdio.h>

void xoa(int a[], int *n, int k) {
    for (int i = k; i < *n - 1; i++) a[i] = a[i + 1];
    (*n)--;
}

int main() {
    int a[] = {10, 20, 30, 40, 50};
    int n = 5;
    xoa(a, &n, 1);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
10 30 40 50
```

## 3. Xóa tất cả phần tử bằng x
Thay vì gọi `xoa` nhiều lần (chậm), ta dùng một chỉ số `m` để "ghi lại" các phần tử được giữ:
```c
#include <stdio.h>

int main() {
    int a[] = {3, 1, 3, 4, 3, 5};
    int n = 6, x = 3, m = 0;
    for (int i = 0; i < n; i++)
        if (a[i] != x) a[m++] = a[i];
    n = m;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
1 4 5
```

## 4. Chèn vào mảng đã sắp xếp
```c
#include <stdio.h>

int main() {
    int a[100] = {1, 3, 5, 7, 9};
    int n = 5, x = 6;
    int i = n - 1;
    while (i >= 0 && a[i] > x) {
        a[i + 1] = a[i];
        i--;
    }
    a[i + 1] = x;
    n++;
    for (int j = 0; j < n; j++) printf("%d ", a[j]);
    printf("\n");
    return 0;
}
```
```output
1 3 5 6 7 9
```

## 5. Tự luyện
:::exercise Bài 1: Xóa các phần tử trùng lặp trong mảng, chỉ giữ lần xuất hiện đầu tiên.
:::solution
```c
#include <stdio.h>

int main() {
    int a[] = {4, 2, 4, 1, 2, 7, 1};
    int n = 7, m = 0;
    for (int i = 0; i < n; i++) {
        int daCo = 0;
        for (int j = 0; j < m; j++)
            if (a[j] == a[i]) { daCo = 1; break; }
        if (!daCo) a[m++] = a[i];
    }
    for (int i = 0; i < m; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
4 2 1 7
```
:::
:::
