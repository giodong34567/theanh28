---
title: Số Fibonacci
---
Dãy **Fibonacci** bắt đầu bằng 0, 1 và mỗi số tiếp theo bằng tổng hai số đứng trước: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34…

Công thức: F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).

## 1. In n số Fibonacci đầu tiên
Chỉ cần giữ hai số liền trước:
```c
#include <stdio.h>

int main() {
    int n = 12;
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        printf("%lld ", a);
        long long c = a + b;
        a = b;
        b = c;
    }
    printf("\n");
    return 0;
}
```
```output
0 1 1 2 3 5 8 13 21 34 55 89
```

## 2. Lưu vào mảng
```c
#include <stdio.h>

int main() {
    long long f[93];
    f[0] = 0; f[1] = 1;
    for (int i = 2; i <= 92; i++) f[i] = f[i - 1] + f[i - 2];
    printf("F(50) = %lld\n", f[50]);
    printf("F(92) = %lld\n", f[92]);
    return 0;
}
```
```output
F(50) = 12586269025
F(92) = 7540113804746346429
```
:::warn Giới hạn của long long
F(92) là số Fibonacci lớn nhất vừa với `long long`. F(93) đã bị tràn số. Với n lớn hơn, đề bài thường yêu cầu lấy kết quả **chia lấy dư** cho một số như 10^9 + 7.
:::

## 3. Kiểm tra số Fibonacci
```c
#include <stdio.h>

int laFibo(long long n) {
    long long a = 0, b = 1;
    while (a < n) {
        long long c = a + b;
        a = b;
        b = c;
    }
    return a == n;
}

int main() {
    long long x[] = {21, 22, 144, 0, 100};
    for (int i = 0; i < 5; i++)
        printf("%lld: %s\n", x[i], laFibo(x[i]) ? "YES" : "NO");
    return 0;
}
```
```output
21: YES
22: NO
144: YES
0: YES
100: NO
```

## 4. Bài tập
:::exercise Bài 1: Tính F(n) mod 1000000007 với n ≤ 10^6.
:::solution
```c
#include <stdio.h>
#define MOD 1000000007

int main() {
    int n;
    scanf("%d", &n);
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        long long c = (a + b) % MOD;
        a = b;
        b = c;
    }
    printf("%lld\n", a);
    return 0;
}
```
```input
100
```
```output
687995182
```
:::
:::
