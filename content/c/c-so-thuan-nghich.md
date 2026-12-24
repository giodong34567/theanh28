---
title: Số thuận nghịch
---
**Số thuận nghịch** (số đối xứng, palindrome) là số đọc từ trái sang phải hay từ phải sang trái đều giống nhau, ví dụ 121, 1331, 7, 45654.

## 1. Ý tưởng
Đảo ngược số n rồi so sánh với chính nó. Để đảo số, ta lần lượt lấy chữ số cuối (`n % 10`) ghép vào số mới.
```c
#include <stdio.h>

long long daoNguoc(long long n) {
    long long r = 0;
    while (n > 0) {
        r = r * 10 + n % 10;
        n /= 10;
    }
    return r;
}

int thuanNghich(long long n) {
    return daoNguoc(n) == n;
}

int main() {
    long long a[] = {121, 123, 45654, 7, 1221, 10};
    for (int i = 0; i < 6; i++) {
        printf("%lld: %s\n", a[i], thuanNghich(a[i]) ? "YES" : "NO");
    }
    return 0;
}
```
```output
121: YES
123: NO
45654: YES
7: YES
1221: YES
10: NO
```

## 2. Liệt kê số thuận nghịch
```c
#include <stdio.h>

int thuanNghich(int n) {
    int r = 0, goc = n;
    while (n > 0) {
        r = r * 10 + n % 10;
        n /= 10;
    }
    return r == goc;
}

int main() {
    int dem = 0;
    for (int i = 100; i <= 200; i++) {
        if (thuanNghich(i)) {
            printf("%d ", i);
            dem++;
        }
    }
    printf("\nCo %d so\n", dem);
    return 0;
}
```
```output
101 111 121 131 141 151 161 171 181 191 
Co 10 so
```
:::note Lưu bản gốc
Vòng `while` làm thay đổi n, nên cần lưu giá trị ban đầu vào biến `goc` trước khi đảo.
:::

## 3. Bài tập
:::exercise Bài 1: Đếm các số có 5 chữ số vừa thuận nghịch vừa có tổng chữ số chia hết cho 10.
:::solution
```c
#include <stdio.h>

int thuanNghich(int n) {
    int r = 0, goc = n;
    while (n > 0) { r = r * 10 + n % 10; n /= 10; }
    return r == goc;
}

int tongChuSo(int n) {
    int t = 0;
    while (n > 0) { t += n % 10; n /= 10; }
    return t;
}

int main() {
    int dem = 0;
    for (int i = 10000; i <= 99999; i++) {
        if (thuanNghich(i) && tongChuSo(i) % 10 == 0) dem++;
    }
    printf("%d\n", dem);
    return 0;
}
```
```output
90
```
:::
:::
