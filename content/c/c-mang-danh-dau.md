---
title: Mảng đánh dấu
---
**Mảng đánh dấu** (mảng đếm) dùng chính **giá trị** của phần tử làm **chỉ số**. Kỹ thuật này giúp đếm tần suất, kiểm tra tồn tại và loại bỏ trùng lặp rất nhanh.

## 1. Ý tưởng
Giả sử các giá trị nằm trong khoảng 0 đến 1000. Tạo mảng `dem[1001]` toàn số 0, gặp giá trị x thì tăng `dem[x]`:
```c
#include <stdio.h>

int dem[1001];

int main() {
    int a[] = {3, 7, 3, 1, 7, 7, 9};
    int n = 7;
    for (int i = 0; i < n; i++) dem[a[i]]++;
    for (int x = 0; x <= 1000; x++) {
        if (dem[x] > 0) printf("%d xuat hien %d lan\n", x, dem[x]);
    }
    return 0;
}
```
```output
1 xuat hien 1 lan
3 xuat hien 2 lan
7 xuat hien 3 lan
9 xuat hien 1 lan
```
:::tip Khai báo toàn cục
Mảng đếm thường lớn nên khai báo **toàn cục** để được tự khởi tạo bằng 0 và không bị giới hạn kích thước stack.
:::

## 2. In theo thứ tự xuất hiện
Nếu muốn in theo thứ tự xuất hiện trong mảng (không theo giá trị), duyệt lại mảng gốc và "xóa dấu" sau khi in:
```c
#include <stdio.h>

int dem[1001];

int main() {
    int a[] = {5, 2, 5, 8, 2, 5};
    int n = 6;
    for (int i = 0; i < n; i++) dem[a[i]]++;
    for (int i = 0; i < n; i++) {
        if (dem[a[i]] > 0) {
            printf("%d: %d\n", a[i], dem[a[i]]);
            dem[a[i]] = 0;
        }
    }
    return 0;
}
```
```output
5: 3
2: 2
8: 1
```

## 3. Tìm số nguyên dương nhỏ nhất không có trong mảng
```c
#include <stdio.h>

int co[1002];

int main() {
    int a[] = {3, 1, 6, 2, 8};
    int n = 5;
    for (int i = 0; i < n; i++)
        if (a[i] >= 1 && a[i] <= 1001) co[a[i]] = 1;
    int x = 1;
    while (co[x]) x++;
    printf("%d\n", x);
    return 0;
}
```
```output
4
```

## 4. Giá trị âm
Nếu giá trị nằm trong khoảng -1000 đến 1000, cộng thêm 1000 để chỉ số luôn không âm: `dem[a[i] + 1000]++`.

:::warn Giới hạn
Mảng đánh dấu chỉ dùng được khi khoảng giá trị **nhỏ** (khoảng 10^6 - 10^7). Với giá trị tới 10^9, hãy sắp xếp mảng rồi đếm các phần tử liền nhau.
:::

## 5. Tự luyện
:::exercise Bài 1: Cho mảng gồm các chữ số. Đếm xem có bao nhiêu chữ số khác nhau.
:::solution
```c
#include <stdio.h>

int main() {
    int a[] = {1, 0, 1, 9, 9, 3, 0};
    int n = 7, co[10] = {0}, kq = 0;
    for (int i = 0; i < n; i++) co[a[i]] = 1;
    for (int d = 0; d < 10; d++) kq += co[d];
    printf("%d\n", kq);
    return 0;
}
```
```output
4
```
:::
:::
