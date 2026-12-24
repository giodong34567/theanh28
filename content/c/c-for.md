---
title: Vòng lặp For
---
Vòng lặp giúp thực hiện một đoạn code **nhiều lần**. `for` thường dùng khi biết trước số lần lặp.

## 1. Cú pháp
```c snippet
for (khởi_tạo; điều_kiện; cập_nhật) {
    // thân vòng lặp
}
```
Thứ tự thực hiện:
1. Chạy **khởi tạo** (chỉ một lần).
2. Kiểm tra **điều kiện**: sai thì thoát vòng lặp.
3. Chạy **thân** vòng lặp.
4. Chạy **cập nhật**, quay lại bước 2.

## 2. Ví dụ cơ bản
```c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\n");
    for (int i = 10; i > 0; i -= 3) {
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```output
1 2 3 4 5 
10 7 4 1 
```

## 3. Tính tổng và giai thừa
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    long long tong = 0, gt = 1;
    for (int i = 1; i <= n; i++) {
        tong += i;
        gt *= i;
    }
    printf("Tong 1..%d = %lld\n", n, tong);
    printf("%d! = %lld\n", n, gt);
    return 0;
}
```
```input
10
```
```output
Tong 1..10 = 55
10! = 3628800
```
:::tip Biến tích lũy
Biến tổng khởi tạo bằng **0**, biến tích khởi tạo bằng **1**. Dùng `long long` vì giai thừa tăng rất nhanh.
:::

## 4. Vòng lặp lồng nhau
```c
#include <stdio.h>

int main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\n");
    }
    return 0;
}
```
```output
*
**
***
****
```
```c
#include <stdio.h>

int main() {
    // bảng cửu chương 2 đến 4, nhân 1 đến 3
    for (int i = 1; i <= 3; i++) {
        for (int j = 2; j <= 4; j++) {
            printf("%d x %d = %-3d ", j, i, j * i);
        }
        printf("\n");
    }
    return 0;
}
```
```output
2 x 1 = 2   3 x 1 = 3   4 x 1 = 4
2 x 2 = 4   3 x 2 = 6   4 x 2 = 8
2 x 3 = 6   3 x 3 = 9   4 x 3 = 12
```

:::warn Lỗi hay gặp
- `for (int i = 0; i < n; i++);` có dấu `;` thừa: thân vòng lặp bị rỗng.
- Dùng `i <= n` hay `i < n` cần cân nhắc kỹ để không thừa hoặc thiếu một lần lặp.
:::

## 5. Bài tập
:::exercise Bài 1: Nhập n, in ra tất cả ước của n.
:::solution
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        if (n % i == 0) printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```input
12
```
```output
1 2 3 4 6 12
```
:::
:::
:::exercise Bài 2: In tam giác số với n = 4 như sau: dòng i in các số từ 1 đến i.
:::solution
```c
#include <stdio.h>

int main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%d ", j);
        printf("\n");
    }
    return 0;
}
```
```output
1
1 2
1 2 3
1 2 3 4
```
:::
:::
