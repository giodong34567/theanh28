---
title: Tính tổng ước số nguyên
---
Bài toán: cho số nguyên dương n, tính tổng các ước của n. Ví dụ các ước của 12 là 1, 2, 3, 4, 6, 12, tổng bằng 28.

## 1. Cách 1: duyệt từ 1 đến n
```c
#include <stdio.h>

long long tongUoc(int n) {
    long long tong = 0;
    for (int i = 1; i <= n; i++) {
        if (n % i == 0) tong += i;
    }
    return tong;
}

int main() {
    printf("%lld\n", tongUoc(12));
    printf("%lld\n", tongUoc(28));
    return 0;
}
```
```output
28
56
```
Cách này cần n phép thử. Với n khoảng 10^9, chương trình chạy rất chậm.

## 2. Cách 2: duyệt đến căn bậc hai của n
Nếu `i` là ước của n thì `n / i` cũng là ước. Các ước luôn đi theo **cặp** (i, n/i) với i ≤ √n, nên ta chỉ cần duyệt i từ 1 đến √n:
```c
#include <stdio.h>

long long tongUoc(long long n) {
    long long tong = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            tong += i;
            if (i != n / i) tong += n / i;   // tránh cộng 2 lần khi n là số chính phương
        }
    }
    return tong;
}

int main() {
    printf("%lld\n", tongUoc(12));
    printf("%lld\n", tongUoc(36));
    printf("%lld\n", tongUoc(1000000000));
    return 0;
}
```
```output
28
91
2497558338
```
:::tip Dùng `i * i <= n` thay vì `i <= sqrt(n)`
Cách viết `i * i <= n` tránh sai số số thực và không phải gọi hàm `sqrt` mỗi vòng lặp. Độ phức tạp giảm từ O(n) xuống O(√n).
:::

## 3. Đếm số ước
Cùng ý tưởng, ta đếm số ước:
```c
#include <stdio.h>

int demUoc(int n) {
    int dem = 0;
    for (int i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            dem++;
            if (i != n / i) dem++;
        }
    }
    return dem;
}

int main() {
    printf("%d %d %d\n", demUoc(12), demUoc(36), demUoc(13));
    return 0;
}
```
```output
6 9 2
```

## 4. Bài tập
:::exercise Bài 1: Tính tổng các ước **chẵn** của n.
:::solution
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    long long tong = 0;
    for (int i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            if (i % 2 == 0) tong += i;
            int j = n / i;
            if (j != i && j % 2 == 0) tong += j;
        }
    }
    printf("%lld\n", tong);
    return 0;
}
```
```input
12
```
```output
24
```
:::
:::
