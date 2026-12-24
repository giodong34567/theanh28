---
title: Con trỏ và mảng 1 chiều
---
Trong C, mảng và con trỏ có quan hệ rất chặt chẽ: **tên mảng chính là địa chỉ của phần tử đầu tiên**. Hiểu điều này giúp bạn hiểu vì sao truyền mảng vào hàm thì hàm sửa được mảng gốc.

## 1. Tên mảng là địa chỉ
```c
#include <stdio.h>

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;            // tương đương p = &a[0]
    printf("%d\n", *p);
    printf("%d\n", a == &a[0]);
    return 0;
}
```
```output
10
1
```

## 2. Số học con trỏ
Cộng con trỏ với k sẽ dịch đi **k phần tử** (không phải k byte). Vì thế `*(a + i)` chính là `a[i]`:
```c
#include <stdio.h>

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;
    printf("%d %d\n", *(p + 2), p[2]);
    printf("%d\n", *(a + 4));
    p++;                         // p trỏ tới a[1]
    printf("%d\n", *p);
    int *q = &a[4];
    printf("Khoang cach: %ld\n", (long)(q - p));
    return 0;
}
```
```output
30 30
50
20
Khoang cach: 3
```

## 3. Duyệt mảng bằng con trỏ
```c
#include <stdio.h>

int main() {
    int a[] = {3, 6, 9, 12};
    int n = 4;
    for (int *p = a; p < a + n; p++) {
        printf("%d ", *p);
    }
    printf("\n");
    return 0;
}
```
```output
3 6 9 12
```

## 4. Truyền mảng vào hàm
Hai cách khai báo tham số sau là **hoàn toàn tương đương**: `int a[]` và `int *a`.
```c
#include <stdio.h>

int tong(int *a, int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}

int main() {
    int a[] = {1, 2, 3, 4, 5, 6};
    printf("%d\n", tong(a, 6));
    printf("%d\n", tong(a + 3, 3));   // tổng 3 phần tử cuối
    return 0;
}
```
```output
21
15
```
:::warn sizeof trong hàm
Trong hàm, tham số mảng thực chất là con trỏ, nên `sizeof(a)` trả về kích thước con trỏ (thường 8 byte), **không phải** kích thước mảng. Vì thế luôn phải truyền thêm n.
:::

## 5. Khác biệt giữa mảng và con trỏ
- Không thể gán lại tên mảng: `a = p;` là lỗi, còn `p = a;` hợp lệ.
- `sizeof(a)` với mảng trả về kích thước cả mảng, với con trỏ trả về kích thước con trỏ.

## 6. Bài tập
:::exercise Bài 1: Viết hàm đảo ngược mảng chỉ dùng con trỏ (không dùng chỉ số `[]`).
:::solution
```c
#include <stdio.h>

void dao(int *dau, int *cuoi) {
    while (dau < cuoi) {
        int t = *dau;
        *dau = *cuoi;
        *cuoi = t;
        dau++;
        cuoi--;
    }
}

int main() {
    int a[] = {1, 2, 3, 4, 5};
    dao(a, a + 4);
    for (int *p = a; p < a + 5; p++) printf("%d ", *p);
    printf("\n");
    return 0;
}
```
```output
5 4 3 2 1
```
:::
:::
