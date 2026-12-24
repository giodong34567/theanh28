---
title: Số nguyên tố
---
**Số nguyên tố** là số tự nhiên lớn hơn 1, chỉ có đúng hai ước là 1 và chính nó: 2, 3, 5, 7, 11, 13… Kiểm tra số nguyên tố là một trong những bài toán kinh điển nhất.

## 1. Kiểm tra số nguyên tố
Nếu n có một ước d với 1 < d < n thì luôn có một ước nhỏ hơn hoặc bằng √n. Vì vậy chỉ cần thử chia n cho các số từ 2 đến √n:
```c
#include <stdio.h>

int laNguyenTo(long long n) {
    if (n < 2) return 0;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main() {
    long long a[] = {1, 2, 17, 21, 97, 1000000007};
    for (int i = 0; i < 6; i++) {
        printf("%lld: %s\n", a[i], laNguyenTo(a[i]) ? "YES" : "NO");
    }
    return 0;
}
```
```output
1: NO
2: YES
17: YES
21: NO
97: YES
1000000007: YES
```
:::warn Số 0 và 1
0 và 1 **không** phải số nguyên tố. Đừng quên điều kiện `n < 2`.
:::

## 2. Liệt kê số nguyên tố
```c
#include <stdio.h>

int laNguyenTo(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main() {
    for (int i = 1; i <= 50; i++) {
        if (laNguyenTo(i)) printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```output
2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
```

## 3. Sàng Eratosthenes
Khi cần liệt kê **rất nhiều** số nguyên tố (ví dụ mọi số ≤ 10^6), sàng Eratosthenes nhanh hơn nhiều. Ý tưởng: lần lượt lấy mỗi số nguyên tố p và gạch bỏ tất cả bội của nó.
```c
#include <stdio.h>
#define N 100

int nt[N + 1];

int main() {
    for (int i = 0; i <= N; i++) nt[i] = 1;
    nt[0] = nt[1] = 0;
    for (int p = 2; p * p <= N; p++) {
        if (nt[p]) {
            for (int j = p * p; j <= N; j += p) nt[j] = 0;
        }
    }
    int dem = 0;
    for (int i = 2; i <= N; i++) if (nt[i]) dem++;
    printf("Co %d so nguyen to <= %d\n", dem, N);
    return 0;
}
```
```output
Co 25 so nguyen to <= 100
```
:::tip Vì sao bắt đầu từ p * p?
Các bội nhỏ hơn p² như 2p, 3p… đã bị gạch bởi các số nguyên tố nhỏ hơn p trước đó rồi.
:::

## 4. Bài tập
:::exercise Bài 1: Nhập n, in ra tổng các số nguyên tố nhỏ hơn hoặc bằng n.
:::solution
```c
#include <stdio.h>

int laNguyenTo(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main() {
    int n;
    scanf("%d", &n);
    long long tong = 0;
    for (int i = 2; i <= n; i++)
        if (laNguyenTo(i)) tong += i;
    printf("%lld\n", tong);
    return 0;
}
```
```input
20
```
```output
77
```
:::
:::
