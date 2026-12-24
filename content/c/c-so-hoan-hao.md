---
title: Số hoàn hảo
---
**Số hoàn hảo** là số nguyên dương bằng tổng các ước của nó (không tính chính nó). Ví dụ 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14.

## 1. Kiểm tra số hoàn hảo
Áp dụng cách [tính tổng ước](c-tong-uoc.html) trong O(√n), rồi trừ đi chính n:
```c
#include <stdio.h>

int hoanHao(long long n) {
    if (n < 2) return 0;
    long long tong = 1;                  // ước 1
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            tong += i;
            if (i != n / i) tong += n / i;
        }
    }
    return tong == n;
}

int main() {
    long long a[] = {6, 12, 28, 496, 8128, 1};
    for (int i = 0; i < 6; i++) {
        printf("%lld: %s\n", a[i], hoanHao(a[i]) ? "YES" : "NO");
    }
    return 0;
}
```
```output
6: YES
12: NO
28: YES
496: YES
8128: YES
1: NO
```

## 2. Liệt kê số hoàn hảo
```c
#include <stdio.h>

int hoanHao(int n) {
    if (n < 2) return 0;
    int tong = 1;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            tong += i;
            if (i != n / i) tong += n / i;
        }
    }
    return tong == n;
}

int main() {
    for (int i = 1; i <= 10000; i++) {
        if (hoanHao(i)) printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```output
6 28 496 8128
```
:::note Số hoàn hảo rất hiếm
Bốn số hoàn hảo đầu tiên là 6, 28, 496, 8128. Số tiếp theo đã là 33 550 336. Mọi số hoàn hảo chẵn đều có dạng 2^(p-1) × (2^p - 1) với 2^p - 1 là số nguyên tố (số nguyên tố Mersenne).
:::

## 3. Bài tập
:::exercise Bài 1: Một số gọi là **dư** nếu tổng ước thực sự lớn hơn nó (ví dụ 12: 1+2+3+4+6 = 16 > 12). Đếm số dư nhỏ hơn hoặc bằng 100.
:::solution
```c
#include <stdio.h>

int tongUocThuc(int n) {
    if (n < 2) return 0;
    int tong = 1;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            tong += i;
            if (i != n / i) tong += n / i;
        }
    }
    return tong;
}

int main() {
    int dem = 0;
    for (int i = 1; i <= 100; i++)
        if (tongUocThuc(i) > i) dem++;
    printf("%d\n", dem);
    return 0;
}
```
```output
22
```
:::
:::
