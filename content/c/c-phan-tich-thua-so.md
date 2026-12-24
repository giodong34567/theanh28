---
title: Phân tích thừa số nguyên tố
---
Mọi số nguyên lớn hơn 1 đều viết được duy nhất dưới dạng tích các số nguyên tố, ví dụ 360 = 2³ × 3² × 5. Bài này viết chương trình phân tích một số ra thừa số nguyên tố.

## 1. Ý tưởng
Lần lượt thử chia n cho i = 2, 3, 4…: chừng nào n còn chia hết cho i thì in i và chia n cho i. Vì các thừa số nhỏ đã được chia hết trước, mỗi i chia hết n chắc chắn là số nguyên tố.

Chỉ cần thử i đến √n. Nếu sau cùng n vẫn lớn hơn 1, phần còn lại chính là một thừa số nguyên tố.
```c
#include <stdio.h>

void phanTich(long long n) {
    for (long long i = 2; i * i <= n; i++) {
        while (n % i == 0) {
            printf("%lld ", i);
            n /= i;
        }
    }
    if (n > 1) printf("%lld", n);
    printf("\n");
}

int main() {
    phanTich(360);
    phanTich(97);
    phanTich(1001);
    phanTich(9999999967LL);
    return 0;
}
```
```output
2 2 2 3 3 5
97
7 11 13
9999999967
```

## 2. In dạng lũy thừa
```c
#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    int dau = 1;
    for (long long i = 2; i * i <= n; i++) {
        int mu = 0;
        while (n % i == 0) { mu++; n /= i; }
        if (mu > 0) {
            if (!dau) printf(" * ");
            printf("%lld^%d", i, mu);
            dau = 0;
        }
    }
    if (n > 1) {
        if (!dau) printf(" * ");
        printf("%lld^1", n);
    }
    printf("\n");
    return 0;
}
```
```input
360
```
```output
2^3 * 3^2 * 5^1
```

## 3. Ứng dụng: đếm ước
Nếu n = p1^a1 × p2^a2 × … thì số ước của n bằng (a1 + 1)(a2 + 1)…
```c
#include <stdio.h>

int main() {
    long long n = 360, soUoc = 1;
    for (long long i = 2; i * i <= n; i++) {
        int mu = 0;
        while (n % i == 0) { mu++; n /= i; }
        soUoc *= mu + 1;
    }
    if (n > 1) soUoc *= 2;
    printf("%lld\n", soUoc);
    return 0;
}
```
```output
24
```
:::note
360 = 2³ × 3² × 5¹ nên có (3+1)(2+1)(1+1) = 24 ước.
:::

## 4. Bài tập
:::exercise Bài 1: Tìm thừa số nguyên tố lớn nhất của n.
:::solution
```c
#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    long long lonNhat = 1;
    for (long long i = 2; i * i <= n; i++) {
        while (n % i == 0) { lonNhat = i; n /= i; }
    }
    if (n > 1) lonNhat = n;
    printf("%lld\n", lonNhat);
    return 0;
}
```
```input
600851475143
```
```output
6857
```
:::
:::
