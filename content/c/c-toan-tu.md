---
title: Toán tử - Operator
---
Toán tử là ký hiệu dùng để thực hiện phép tính trên các giá trị (toán hạng). C có rất nhiều toán tử, bài này đi qua các nhóm quan trọng nhất.

## 1. Toán tử số học
| Toán tử | Ý nghĩa | Ví dụ (a = 17, b = 5) |
|---|---|---|
| `+` `-` `*` | Cộng, trừ, nhân | `a * b` = 85 |
| `/` | Chia (2 số nguyên thì chia lấy nguyên) | `a / b` = 3 |
| `%` | Chia lấy dư (chỉ dùng cho số nguyên) | `a % b` = 2 |

```c
#include <stdio.h>

int main() {
    int a = 17, b = 5;
    printf("%d %d %d %d %d\n", a + b, a - b, a * b, a / b, a % b);
    printf("%.1f\n", 17.0 / 5);
    printf("%d %d\n", -17 / 5, -17 % 5);
    return 0;
}
```
```output
22 12 85 3 2
3.4
-3 -2
```
:::tip Ứng dụng của %
`n % 2 == 0` kiểm tra số chẵn, `n % 10` lấy chữ số cuối, `n / 10` bỏ chữ số cuối.
:::

## 2. Toán tử gán và tăng giảm
- `+=`, `-=`, `*=`, `/=`, `%=`: `x += 3` tương đương `x = x + 3`.
- `++` tăng 1, `--` giảm 1. `x++` (hậu tố) trả về giá trị **cũ** rồi mới tăng, `++x` (tiền tố) tăng trước rồi trả về giá trị **mới**.

```c
#include <stdio.h>

int main() {
    int x = 10;
    x += 5;
    x *= 2;
    printf("x = %d\n", x);
    int a = 5;
    int b = a++;   // b = 5, a = 6
    int c = ++a;   // a = 7, c = 7
    printf("a = %d, b = %d, c = %d\n", a, b, c);
    return 0;
}
```
```output
x = 30
a = 7, b = 5, c = 7
```

## 3. Toán tử so sánh và logic
Kết quả của phép so sánh là `1` (đúng) hoặc `0` (sai).

| Toán tử | Ý nghĩa |
|---|---|
| `==` `!=` | Bằng, khác |
| `<` `<=` `>` `>=` | So sánh lớn nhỏ |
| `&&` | VÀ: đúng khi cả hai vế đúng |
| `\|\|` | HOẶC: đúng khi ít nhất một vế đúng |
| `!` | PHỦ ĐỊNH |

```c
#include <stdio.h>

int main() {
    int n = 15;
    printf("%d\n", n > 10);
    printf("%d\n", n % 3 == 0 && n % 5 == 0);
    printf("%d\n", n < 0 || n > 100);
    printf("%d\n", !(n == 15));
    return 0;
}
```
```output
1
1
0
0
```
:::warn Nhầm `=` và `==`
`if (x = 5)` là **gán** 5 cho x (luôn đúng), còn `if (x == 5)` mới là **so sánh**.
:::

## 4. Toán tử ba ngôi
`điều_kiện ? giá_trị_nếu_đúng : giá_trị_nếu_sai`
```c
#include <stdio.h>

int main() {
    int a = 8, b = 13;
    int max = a > b ? a : b;
    printf("Max = %d\n", max);
    printf("%s\n", a % 2 == 0 ? "a chan" : "a le");
    return 0;
}
```
```output
Max = 13
a chan
```

## 5. Toán tử bit
Làm việc trên từng bit của số nguyên: `&` (AND), `|` (OR), `^` (XOR), `~` (NOT), `<<` (dịch trái), `>>` (dịch phải).
```c
#include <stdio.h>

int main() {
    int a = 12, b = 10;   // 1100 và 1010
    printf("%d %d %d\n", a & b, a | b, a ^ b);
    printf("%d %d\n", 1 << 4, a >> 2);
    return 0;
}
```
```output
8 14 6
16 3
```
`1 << k` bằng 2 mũ k, `x >> 1` tương đương chia 2.

## 6. Độ ưu tiên
Thứ tự ưu tiên từ cao xuống thấp (rút gọn): `()` → `!`, `++`, `--` → `*`, `/`, `%` → `+`, `-` → `<`, `>`… → `==`, `!=` → `&&` → `||` → `?:` → `=`, `+=`…

Khi không chắc, hãy dùng dấu ngoặc `()` cho rõ ràng.

## 7. Bài tập
:::exercise Bài 1: Nhập số nguyên có 3 chữ số, in ra tổng các chữ số.
:::solution
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int tong = n / 100 + n / 10 % 10 + n % 10;
    printf("%d\n", tong);
    return 0;
}
```
```input
479
```
```output
20
```
:::
:::
