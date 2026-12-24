---
title: Bài tập đệ quy
---
Luyện tư duy đệ quy qua các bài tập kinh điển. Với mỗi bài, hãy tự xác định **trường hợp cơ sở** và **cách đưa về bài toán nhỏ hơn** trước khi xem lời giải.

## 1. Đảo ngược số
In các chữ số của n theo thứ tự ngược lại.
```c
#include <stdio.h>

void inNguoc(int n) {
    printf("%d", n % 10);
    if (n >= 10) inNguoc(n / 10);
}

int main() {
    inNguoc(12345);
    printf("\n");
    return 0;
}
```
```output
54321
```

## 2. Chuyển sang hệ nhị phân
Chữ số cuối của dạng nhị phân là `n % 2`, phần còn lại là dạng nhị phân của `n / 2`. Gọi đệ quy **trước** khi in để các chữ số ra đúng thứ tự:
```c
#include <stdio.h>

void nhiPhan(int n) {
    if (n >= 2) nhiPhan(n / 2);
    printf("%d", n % 2);
}

int main() {
    nhiPhan(13);
    printf("\n");
    nhiPhan(255);
    printf("\n");
    return 0;
}
```
```output
1101
11111111
```

## 3. UCLN đệ quy
```c
#include <stdio.h>

int ucln(int a, int b) {
    if (b == 0) return a;
    return ucln(b, a % b);
}

int main() {
    printf("%d\n", ucln(84, 36));
    return 0;
}
```
```output
12
```

## 4. Tháp Hà Nội
Chuyển n đĩa từ cọc A sang cọc C, dùng cọc B trung gian, mỗi lần chuyển 1 đĩa và đĩa lớn không được nằm trên đĩa nhỏ. Ý tưởng: chuyển n-1 đĩa sang B, chuyển đĩa lớn nhất sang C, rồi chuyển n-1 đĩa từ B sang C.
```c
#include <stdio.h>

void thap(int n, char tu, char den, char trungGian) {
    if (n == 0) return;
    thap(n - 1, tu, trungGian, den);
    printf("Chuyen dia %d: %c -> %c\n", n, tu, den);
    thap(n - 1, trungGian, den, tu);
}

int main() {
    thap(3, 'A', 'C', 'B');
    return 0;
}
```
```output
Chuyen dia 1: A -> C
Chuyen dia 2: A -> B
Chuyen dia 1: C -> B
Chuyen dia 3: A -> C
Chuyen dia 1: B -> A
Chuyen dia 2: B -> C
Chuyen dia 1: A -> C
```
:::note
Với n đĩa cần 2^n - 1 lần chuyển.
:::

## 5. Tổ hợp C(n, k)
Công thức Pascal: C(n, k) = C(n-1, k-1) + C(n-1, k), với C(n, 0) = C(n, n) = 1.
```c
#include <stdio.h>

int toHop(int n, int k) {
    if (k == 0 || k == n) return 1;
    return toHop(n - 1, k - 1) + toHop(n - 1, k);
}

int main() {
    printf("%d %d\n", toHop(5, 2), toHop(10, 3));
    return 0;
}
```
```output
10 120
```

## 6. Tự luyện
:::exercise Bài 1: Viết hàm đệ quy tính tổng 1 + 2 + ... + n.
:::solution
```c
#include <stdio.h>

int tong(int n) {
    if (n == 0) return 0;
    return n + tong(n - 1);
}

int main() {
    printf("%d\n", tong(100));
    return 0;
}
```
```output
5050
```
:::
:::
:::exercise Bài 2: Viết hàm đệ quy đếm số chữ số của n.
:::solution
```c
#include <stdio.h>

int demChuSo(long long n) {
    if (n < 10) return 1;
    return 1 + demChuSo(n / 10);
}

int main() {
    printf("%d\n", demChuSo(9876543210LL));
    return 0;
}
```
```output
10
```
:::
:::
