---
title: Tìm kiếm tuyến tính
---
**Tìm kiếm tuyến tính** (linear search) là cách tìm đơn giản nhất: duyệt lần lượt từng phần tử từ đầu đến cuối cho tới khi gặp giá trị cần tìm.

## 1. Cài đặt
```c
#include <stdio.h>

int timKiem(int a[], int n, int x) {
    for (int i = 0; i < n; i++) {
        if (a[i] == x) return i;   // trả về vị trí đầu tiên
    }
    return -1;                     // không tìm thấy
}

int main() {
    int a[] = {7, 3, 9, 3, 5};
    int n = 5;
    printf("%d\n", timKiem(a, n, 3));
    printf("%d\n", timKiem(a, n, 5));
    printf("%d\n", timKiem(a, n, 8));
    return 0;
}
```
```output
1
4
-1
```

## 2. Độ phức tạp
- Trường hợp tốt nhất: phần tử ở đầu mảng, 1 phép so sánh.
- Trường hợp xấu nhất: phần tử ở cuối hoặc không có, n phép so sánh.
- Độ phức tạp: **O(n)**.

Ưu điểm là dùng được với **mọi mảng**, không cần sắp xếp trước.

## 3. Các biến thể
```c
#include <stdio.h>

int main() {
    int a[] = {4, 8, 4, 2, 4, 9};
    int n = 6, x = 4;

    // vị trí cuối cùng
    int cuoi = -1;
    for (int i = n - 1; i >= 0; i--)
        if (a[i] == x) { cuoi = i; break; }
    printf("Vi tri cuoi: %d\n", cuoi);

    // tất cả vị trí và số lần xuất hiện
    int dem = 0;
    printf("Cac vi tri: ");
    for (int i = 0; i < n; i++)
        if (a[i] == x) { printf("%d ", i); dem++; }
    printf("\nSo lan: %d\n", dem);
    return 0;
}
```
```output
Vi tri cuoi: 4
Cac vi tri: 0 2 4 
So lan: 3
```

## 4. Tìm theo điều kiện
Tìm kiếm tuyến tính không chỉ tìm giá trị bằng x, mà có thể tìm phần tử đầu tiên **thỏa điều kiện** bất kỳ:
```c
#include <stdio.h>

int main() {
    int a[] = {3, 7, -2, 8, -5};
    int n = 5;
    int vt = -1;
    for (int i = 0; i < n; i++)
        if (a[i] < 0) { vt = i; break; }
    if (vt != -1) printf("So am dau tien: a[%d] = %d\n", vt, a[vt]);
    return 0;
}
```
```output
So am dau tien: a[2] = -2
```

:::tip Khi nào dùng?
Mảng nhỏ, chưa sắp xếp, hoặc chỉ tìm một vài lần. Nếu mảng lớn và cần tìm nhiều lần, hãy sắp xếp rồi dùng [tìm kiếm nhị phân](c-tim-kiem-nhi-phan.html).
:::
