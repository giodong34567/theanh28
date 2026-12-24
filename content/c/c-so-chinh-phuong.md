---
title: Số chính phương
---
**Số chính phương** là bình phương của một số nguyên: 0, 1, 4, 9, 16, 25, 36… Bài này viết hàm kiểm tra một số có phải số chính phương hay không.

## 1. Dùng hàm sqrt
Lấy căn bậc hai, làm tròn về số nguyên rồi bình phương lại xem có bằng n không:
```c
#include <stdio.h>
#include <math.h>

int laChinhPhuong(long long n) {
    if (n < 0) return 0;
    long long r = (long long)sqrt((double)n);
    while (r * r > n) r--;           // chỉnh sai số số thực
    while ((r + 1) * (r + 1) <= n) r++;
    return r * r == n;
}

int main() {
    long long a[] = {16, 20, 1, 0, 1000000000000LL, 999999999999LL};
    for (int i = 0; i < 6; i++) {
        printf("%lld: %s\n", a[i], laChinhPhuong(a[i]) ? "YES" : "NO");
    }
    return 0;
}
```
```output
16: YES
20: NO
1: YES
0: YES
1000000000000: YES
999999999999: NO
```
:::warn Sai số khi số lớn
`sqrt` trả về `double`, có thể lệch một chút với số rất lớn. Hai vòng `while` nhỏ phía sau đảm bảo `r` đúng bằng phần nguyên của căn n.
:::

## 2. Không dùng thư viện
Với n vừa phải, có thể duyệt i tăng dần cho tới khi i * i ≥ n:
```c
#include <stdio.h>

int laChinhPhuong(int n) {
    int i = 0;
    while (i * i < n) i++;
    return i * i == n;
}

int main() {
    printf("%d %d\n", laChinhPhuong(49), laChinhPhuong(50));
    return 0;
}
```
```output
1 0
```

## 3. Liệt kê số chính phương trong đoạn
```c
#include <stdio.h>

int main() {
    int a = 10, b = 100;
    for (int i = 0; i * i <= b; i++) {
        if (i * i >= a) printf("%d ", i * i);
    }
    printf("\n");
    return 0;
}
```
```output
16 25 36 49 64 81 100
```
Thay vì kiểm tra từng số trong đoạn, ta sinh trực tiếp các bình phương, nhanh hơn rất nhiều.

## 4. Bài tập
:::exercise Bài 1: Đếm số lượng số chính phương trong đoạn [a, b] với a, b ≤ 10^12.
:::solution
Số chính phương trong [a, b] là i² với i từ ⌈√a⌉ đến ⌊√b⌋.
```c
#include <stdio.h>
#include <math.h>

long long canNguyen(long long n) {   // phần nguyên của căn n
    long long r = (long long)sqrt((double)n);
    while (r * r > n) r--;
    while ((r + 1) * (r + 1) <= n) r++;
    return r;
}

int main() {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    long long dem = canNguyen(b) - canNguyen(a - 1);
    printf("%lld\n", dem);
    return 0;
}
```
```input
10 100
```
```output
7
```
:::
:::
