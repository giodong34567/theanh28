---
title: Bài tập mảng 1 chiều P2
---
Phần 2 tập trung vào các bài mảng nâng cao hơn: sắp xếp, đếm cặp, xoay mảng và tổng dồn (prefix sum).

## 1. Sắp xếp nổi bọt
Lặp nhiều lượt, mỗi lượt so sánh hai phần tử kề nhau và đổi chỗ nếu sai thứ tự. Sau mỗi lượt, phần tử lớn nhất "nổi" về cuối.
```c
#include <stdio.h>

void sapXep(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
}

int main() {
    int a[] = {5, 2, 9, 1, 5, 6};
    sapXep(a, 6);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
1 2 5 5 6 9
```
:::note
Sắp xếp nổi bọt dễ hiểu nhưng chậm (O(n²)). Khi n lớn, hãy dùng hàm [qsort()](c-qsort.html) có sẵn.
:::

## 2. Đếm cặp có tổng bằng k
```c
#include <stdio.h>

int main() {
    int a[] = {1, 5, 3, 7, 2, 6};
    int n = 6, k = 8, dem = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == k) {
                printf("(%d, %d) ", a[i], a[j]);
                dem++;
            }
    printf("\nCo %d cap\n", dem);
    return 0;
}
```
```output
(1, 7) (5, 3) (2, 6) 
Co 3 cap
```

## 3. Xoay mảng sang trái k vị trí
```c
#include <stdio.h>

int main() {
    int a[] = {1, 2, 3, 4, 5, 6, 7};
    int n = 7, k = 3, b[100];
    for (int i = 0; i < n; i++) b[i] = a[(i + k) % n];
    for (int i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\n");
    return 0;
}
```
```output
4 5 6 7 1 2 3
```

## 4. Tổng dồn (prefix sum)
Gọi `p[i]` là tổng `a[0] + ... + a[i-1]`. Khi đó tổng đoạn từ l đến r (chỉ số tính từ 0) bằng `p[r + 1] - p[l]`, tính được ngay mà không cần lặp lại.
```c
#include <stdio.h>

int main() {
    int a[] = {3, 1, 4, 1, 5, 9, 2, 6};
    int n = 8;
    long long p[9] = {0};
    for (int i = 0; i < n; i++) p[i + 1] = p[i] + a[i];
    printf("Tong a[2..5] = %lld\n", p[6] - p[2]);
    printf("Tong a[0..7] = %lld\n", p[8] - p[0]);
    return 0;
}
```
```output
Tong a[2..5] = 19
Tong a[0..7] = 31
```

## 5. Dãy con liên tiếp có tổng lớn nhất
Thuật toán Kadane: duyệt từ trái sang, giữ tổng tốt nhất kết thúc tại vị trí hiện tại.
```c
#include <stdio.h>

int main() {
    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int n = 9;
    int hienTai = a[0], tot = a[0];
    for (int i = 1; i < n; i++) {
        hienTai = (hienTai + a[i] > a[i]) ? hienTai + a[i] : a[i];
        if (hienTai > tot) tot = hienTai;
    }
    printf("%d\n", tot);
    return 0;
}
```
```output
6
```
Dãy con đạt tổng lớn nhất là `4 -1 2 1`.

## 6. Tự luyện
:::exercise Bài 1: Sắp xếp mảng giảm dần bằng thuật toán chọn (selection sort): mỗi lượt tìm phần tử lớn nhất trong phần còn lại và đưa lên đầu.
:::solution
```c
#include <stdio.h>

int main() {
    int a[] = {4, 8, 1, 9, 3};
    int n = 5;
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] > a[m]) m = j;
        int t = a[i]; a[i] = a[m]; a[m] = t;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
```output
9 8 4 3 1
```
:::
:::
