---
title: Tìm kiếm nhị phân
---
**Tìm kiếm nhị phân** (binary search) tìm phần tử trong mảng **đã sắp xếp** bằng cách liên tục chia đôi vùng tìm kiếm. Với mảng 1 triệu phần tử, chỉ cần khoảng 20 lần so sánh.

## 1. Ý tưởng
1. Xét phần tử ở giữa `a[mid]`.
2. Nếu bằng x: tìm thấy.
3. Nếu `a[mid] < x`: x chỉ có thể nằm ở nửa **phải**.
4. Nếu `a[mid] > x`: x chỉ có thể nằm ở nửa **trái**.
5. Lặp lại cho tới khi vùng tìm kiếm rỗng.

## 2. Cài đặt
```c
#include <stdio.h>

int nhiPhan(int a[], int n, int x) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}

int main() {
    int a[] = {1, 3, 5, 7, 9, 11, 13, 15};
    int n = 8;
    printf("%d\n", nhiPhan(a, n, 11));
    printf("%d\n", nhiPhan(a, n, 1));
    printf("%d\n", nhiPhan(a, n, 6));
    return 0;
}
```
```output
5
0
-1
```
:::tip Vì sao `l + (r - l) / 2`?
Viết `(l + r) / 2` có thể tràn số khi l và r rất lớn. Cách viết trên cho cùng kết quả nhưng an toàn.
:::
:::warn Mảng phải được sắp xếp
Áp dụng tìm kiếm nhị phân lên mảng chưa sắp xếp sẽ cho kết quả sai. Hãy dùng [qsort](c-qsort.html) trước.
:::

## 3. Tìm vị trí đầu tiên lớn hơn hoặc bằng x
Biến thể rất hay dùng (gọi là *lower bound*), đặc biệt khi mảng có phần tử trùng:
```c
#include <stdio.h>

int lowerBound(int a[], int n, int x) {
    int l = 0, r = n;          // tìm trong [l, r)
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (a[mid] >= x) r = mid;
        else l = mid + 1;
    }
    return l;                  // = n nếu mọi phần tử < x
}

int main() {
    int a[] = {1, 2, 4, 4, 4, 7, 9};
    int n = 7;
    printf("%d\n", lowerBound(a, n, 4));
    printf("%d\n", lowerBound(a, n, 5));
    printf("%d\n", lowerBound(a, n, 10));
    // đếm số lần xuất hiện của 4
    printf("%d\n", lowerBound(a, n, 5) - lowerBound(a, n, 4));
    return 0;
}
```
```output
2
5
7
3
```

## 4. Hàm bsearch có sẵn
`stdlib.h` cung cấp `bsearch`, dùng chung kiểu hàm so sánh với `qsort`:
```c
#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main() {
    int a[] = {2, 4, 6, 8, 10};
    int x = 8;
    int *p = bsearch(&x, a, 5, sizeof(int), cmp);
    if (p) printf("Tim thay tai vi tri %ld\n", (long)(p - a));
    else printf("Khong tim thay\n");
    return 0;
}
```
```output
Tim thay tai vi tri 3
```

## 5. So sánh
| | Tuyến tính | Nhị phân |
|---|---|---|
| Yêu cầu | Không | Mảng đã sắp xếp |
| Độ phức tạp | O(n) | O(log n) |
| n = 10^6 | ~10^6 phép so sánh | ~20 phép so sánh |
