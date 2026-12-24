---
title: Ước chung lớn nhất - Bội chung nhỏ nhất
---
**Ước chung lớn nhất** (UCLN, GCD) của a và b là số lớn nhất chia hết cả a và b. **Bội chung nhỏ nhất** (BCNN, LCM) là số dương nhỏ nhất chia hết cho cả a và b.

## 1. Thuật toán Euclid
Tính chất: UCLN(a, b) = UCLN(b, a % b), và UCLN(a, 0) = a. Lặp lại cho tới khi b = 0:
```c
#include <stdio.h>

long long ucln(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    printf("%lld\n", ucln(12, 18));
    printf("%lld\n", ucln(17, 5));
    printf("%lld\n", ucln(1000000000000LL, 750000000000LL));
    return 0;
}
```
```output
6
1
250000000000
```
Chạy tay với (12, 18): (12, 18) → (18, 12) → (12, 6) → (6, 0), kết quả 6. Thuật toán rất nhanh, chỉ cần khoảng log(n) bước.

## 2. Bội chung nhỏ nhất
Công thức: BCNN(a, b) = a × b / UCLN(a, b).
```c
#include <stdio.h>

long long ucln(long long a, long long b) {
    while (b) { long long r = a % b; a = b; b = r; }
    return a;
}

long long bcnn(long long a, long long b) {
    return a / ucln(a, b) * b;    // chia trước để tránh tràn số
}

int main() {
    printf("%lld\n", bcnn(4, 6));
    printf("%lld\n", bcnn(21, 6));
    return 0;
}
```
```output
12
42
```
:::tip Chia trước, nhân sau
Viết `a / ucln * b` thay vì `a * b / ucln` để giá trị trung gian nhỏ hơn, tránh tràn số khi a, b lớn.
:::

## 3. UCLN của nhiều số
UCLN(a, b, c) = UCLN(UCLN(a, b), c):
```c
#include <stdio.h>

int ucln(int a, int b) {
    while (b) { int r = a % b; a = b; b = r; }
    return a;
}

int main() {
    int a[] = {24, 36, 60, 84};
    int g = a[0];
    for (int i = 1; i < 4; i++) g = ucln(g, a[i]);
    printf("%d\n", g);
    return 0;
}
```
```output
12
```

## 4. Bài tập
:::exercise Bài 1: Rút gọn phân số a/b về dạng tối giản.
:::solution
```c
#include <stdio.h>

int ucln(int a, int b) {
    while (b) { int r = a % b; a = b; b = r; }
    return a;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    int g = ucln(a, b);
    printf("%d/%d\n", a / g, b / g);
    return 0;
}
```
```input
18 24
```
```output
3/4
```
:::
:::
