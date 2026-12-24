---
title: Hàm đệ quy
---
**Đệ quy** là khi một hàm **gọi lại chính nó**. Đệ quy giúp giải quyết những bài toán có thể chia thành bài toán nhỏ hơn cùng dạng.

## 1. Cấu trúc hàm đệ quy
Mỗi hàm đệ quy cần hai phần:
- **Trường hợp cơ sở** (base case): bài toán đủ nhỏ để trả lời ngay, giúp đệ quy dừng lại.
- **Lời gọi đệ quy**: đưa bài toán về bài toán nhỏ hơn.

## 2. Ví dụ: giai thừa
n! = n × (n-1)!, và 0! = 1.
```c
#include <stdio.h>

long long giaiThua(int n) {
    if (n == 0) return 1;           // trường hợp cơ sở
    return n * giaiThua(n - 1);     // lời gọi đệ quy
}

int main() {
    printf("%lld\n", giaiThua(5));
    printf("%lld\n", giaiThua(20));
    return 0;
}
```
```output
120
2432902008176640000
```
Quá trình tính `giaiThua(4)`:
```text
giaiThua(4) = 4 * giaiThua(3)
            = 4 * 3 * giaiThua(2)
            = 4 * 3 * 2 * giaiThua(1)
            = 4 * 3 * 2 * 1 * giaiThua(0)
            = 4 * 3 * 2 * 1 * 1 = 24
```

## 3. Ví dụ: tổng chữ số
```c
#include <stdio.h>

int tongChuSo(int n) {
    if (n < 10) return n;
    return n % 10 + tongChuSo(n / 10);
}

int main() {
    printf("%d\n", tongChuSo(98765));
    return 0;
}
```
```output
35
```

## 4. Ví dụ: Fibonacci đệ quy
```c
#include <stdio.h>

int fibo(int n) {
    if (n <= 1) return n;
    return fibo(n - 1) + fibo(n - 2);
}

int main() {
    for (int i = 0; i <= 10; i++) printf("%d ", fibo(i));
    printf("\n");
    return 0;
}
```
```output
0 1 1 2 3 5 8 13 21 34 55
```
:::warn Đệ quy có thể rất chậm
`fibo(n)` gọi lại `fibo(n-2)` nhiều lần, số lời gọi tăng theo cấp số nhân. Với n = 45, chương trình chạy rất lâu. Hãy dùng [vòng lặp](c-fibonacci.html) cho bài này.
:::

## 5. Ngăn xếp lời gọi
Mỗi lời gọi hàm chiếm một phần bộ nhớ trên **stack**. Nếu đệ quy quá sâu (ví dụ hàng triệu tầng) hoặc **quên trường hợp cơ sở**, chương trình bị lỗi **stack overflow** và dừng đột ngột.

## 6. Bài tập
:::exercise Bài 1: Viết hàm đệ quy tính a mũ n (n ≥ 0) theo cách nhanh: a^n = (a^(n/2))² nếu n chẵn.
:::solution
```c
#include <stdio.h>

long long luyThua(long long a, int n) {
    if (n == 0) return 1;
    long long half = luyThua(a, n / 2);
    if (n % 2 == 0) return half * half;
    return half * half * a;
}

int main() {
    printf("%lld\n", luyThua(2, 30));
    printf("%lld\n", luyThua(3, 13));
    return 0;
}
```
```output
1073741824
1594323
```
Cách này chỉ cần khoảng log(n) lời gọi thay vì n.
:::
:::
