---
title: Define và Typedef
---
`#define` tạo hằng hoặc macro, còn `typedef` đặt tên mới cho một kiểu dữ liệu. Cả hai giúp code ngắn gọn và dễ đọc hơn.

## 1. #define hằng số
`#define` là chỉ thị **tiền xử lý**: trước khi biên dịch, mọi chỗ có tên sẽ được thay bằng giá trị tương ứng.
```c
#include <stdio.h>
#define PI 3.14159
#define MAX 100

int main() {
    double r = 3;
    printf("Chu vi: %.2f\n", 2 * PI * r);
    printf("MAX = %d\n", MAX);
    return 0;
}
```
```output
Chu vi: 18.85
MAX = 100
```
:::note
Không có dấu `=` và dấu `;` trong `#define`. Theo quy ước, tên hằng viết **IN HOA**.
:::

## 2. Macro có tham số
```c
#include <stdio.h>
#define BINH_PHUONG(x) ((x) * (x))
#define MAX2(a, b) ((a) > (b) ? (a) : (b))

int main() {
    printf("%d\n", BINH_PHUONG(5));
    printf("%d\n", BINH_PHUONG(2 + 3));
    printf("%d\n", MAX2(7, 12));
    return 0;
}
```
```output
25
25
12
```
:::warn Luôn đặt ngoặc trong macro
Nếu viết `#define BP(x) x * x` thì `BP(2 + 3)` thành `2 + 3 * 2 + 3` = 11 thay vì 25, vì macro chỉ thay thế văn bản.
:::

## 3. typedef
Cú pháp: `typedef kiểu_cũ tên_mới;`
```c
#include <stdio.h>

typedef long long ll;
typedef unsigned int uint;

int main() {
    ll a = 1000000000000LL;
    uint b = 4000000000u;
    printf("%lld\n", a * 3);
    printf("%u\n", b);
    return 0;
}
```
```output
3000000000000
4000000000
```
`typedef` thường được dùng nhiều nhất với [struct](c-struct.html), giúp không phải viết lại chữ `struct` mỗi lần khai báo.

## 4. So sánh #define và typedef
| | `#define` | `typedef` |
|---|---|---|
| Xử lý bởi | Bộ tiền xử lý (thay văn bản) | Trình biên dịch |
| Dùng cho | Hằng, macro, cả tên kiểu | Chỉ tên kiểu |
| Kết thúc bằng `;` | Không | Có |

## 5. Bài tập
:::exercise Bài 1: Viết macro `CHAN(x)` trả về 1 nếu x chẵn, 0 nếu x lẻ. In kết quả với x = 7 và x = 10.
:::solution
```c
#include <stdio.h>
#define CHAN(x) ((x) % 2 == 0)

int main() {
    printf("%d %d\n", CHAN(7), CHAN(10));
    return 0;
}
```
```output
0 1
```
:::
:::
