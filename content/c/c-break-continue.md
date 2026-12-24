---
title: Break và Continue
---
`break` và `continue` giúp điều khiển vòng lặp linh hoạt hơn: thoát hẳn khỏi vòng lặp, hoặc bỏ qua phần còn lại của lần lặp hiện tại.

## 1. break: thoát vòng lặp
```c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i == 5) break;
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```output
1 2 3 4
```
Ứng dụng: tìm số đầu tiên thỏa mãn điều kiện rồi dừng ngay.
```c
#include <stdio.h>

int main() {
    // số nhỏ nhất lớn hơn 100 chia hết cho 7
    int n = 101;
    while (1) {
        if (n % 7 == 0) break;
        n++;
    }
    printf("%d\n", n);
    return 0;
}
```
```output
105
```

## 2. continue: bỏ qua lần lặp hiện tại
```c
#include <stdio.h>

int main() {
    // in số lẻ từ 1 đến 10
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue;
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```output
1 3 5 7 9
```
:::warn continue trong while
Với `while`, nếu `continue` nằm trước câu lệnh cập nhật biến đếm thì biến không bao giờ được tăng, gây lặp vô hạn. Với `for`, phần cập nhật vẫn chạy bình thường.
:::

## 3. break trong vòng lặp lồng nhau
`break` chỉ thoát khỏi vòng lặp **gần nhất** chứa nó:
```c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            if (j == 2) break;
            printf("(%d,%d) ", i, j);
        }
    }
    printf("\n");
    return 0;
}
```
```output
(1,1) (2,1) (3,1)
```

## 4. Bài tập
:::exercise Bài 1: Nhập liên tục các số nguyên, dừng khi gặp số 0. In tổng các số dương đã nhập (bỏ qua số âm).
:::solution
```c
#include <stdio.h>

int main() {
    int x, tong = 0;
    while (1) {
        scanf("%d", &x);
        if (x == 0) break;
        if (x < 0) continue;
        tong += x;
    }
    printf("%d\n", tong);
    return 0;
}
```
```input
4 -2 7 -9 1 0 100
```
```output
12
```
:::
:::
