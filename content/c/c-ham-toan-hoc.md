---
title: Các hàm toán học phổ biến
---
Thư viện `math.h` cung cấp sẵn nhiều hàm toán học: căn bậc hai, lũy thừa, làm tròn, lượng giác… Các hàm này nhận và trả về kiểu `double`.

## 1. Các hàm thường dùng
| Hàm | Ý nghĩa | Ví dụ |
|---|---|---|
| `sqrt(x)` | Căn bậc hai | `sqrt(16)` = 4 |
| `pow(x, y)` | x mũ y | `pow(2, 10)` = 1024 |
| `fabs(x)` | Trị tuyệt đối số thực | `fabs(-2.5)` = 2.5 |
| `ceil(x)` | Làm tròn lên | `ceil(2.1)` = 3 |
| `floor(x)` | Làm tròn xuống | `floor(2.9)` = 2 |
| `round(x)` | Làm tròn gần nhất | `round(2.5)` = 3 |
| `log(x)`, `log10(x)` | Logarit cơ số e, cơ số 10 | `log10(1000)` = 3 |
| `sin`, `cos`, `tan` | Lượng giác (đơn vị radian) | `cos(0)` = 1 |

Hàm `abs(n)` cho số nguyên nằm trong `stdlib.h`.

## 2. Ví dụ
```c
#include <stdio.h>
#include <math.h>
#include <stdlib.h>

int main() {
    printf("%.2f\n", sqrt(2));
    printf("%.0f\n", pow(3, 4));
    printf("%.1f %d\n", fabs(-7.5), abs(-7));
    printf("%.0f %.0f %.0f\n", ceil(4.2), floor(4.8), round(4.5));
    printf("%.0f\n", log10(100000));
    return 0;
}
```
```output
1.41
81
7.5 7
5 4 5
5
```
:::note Biên dịch trên Linux
Với GCC trên Linux, khi dùng `math.h` có thể cần thêm `-lm`: `gcc bai.c -o bai -lm`.
:::

## 3. Cẩn thận với pow cho số nguyên
`pow` trả về số thực, có thể có sai số rất nhỏ. Khi cần lũy thừa số nguyên, nên tự nhân hoặc làm tròn kết quả:
```c
#include <stdio.h>
#include <math.h>

int main() {
    long long x = (long long)round(pow(5, 3));
    long long y = 1;
    for (int i = 0; i < 3; i++) y *= 5;
    printf("%lld %lld\n", x, y);
    return 0;
}
```
```output
125 125
```

## 4. Bài tập
:::exercise Bài 1: Nhập tọa độ hai điểm A(x1, y1), B(x2, y2). In khoảng cách AB với 3 chữ số thập phân.
:::solution
```c
#include <stdio.h>
#include <math.h>

int main() {
    double x1, y1, x2, y2;
    scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2);
    double d = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));
    printf("%.3f\n", d);
    return 0;
}
```
```input
0 0 3 4
```
```output
5.000
```
:::
:::
:::exercise Bài 2: Giải phương trình bậc hai ax² + bx + c = 0 (a ≠ 0), giả sử phương trình có 2 nghiệm phân biệt.
:::solution
```c
#include <stdio.h>
#include <math.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    double delta = b * b - 4 * a * c;
    printf("x1 = %.2f\n", (-b + sqrt(delta)) / (2 * a));
    printf("x2 = %.2f\n", (-b - sqrt(delta)) / (2 * a));
    return 0;
}
```
```input
1 -3 2
```
```output
x1 = 2.00
x2 = 1.00
```
:::
:::
