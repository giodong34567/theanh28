---
title: Hàm atoi(), atoll() và atof()
---
Các hàm này **chuyển chuỗi thành số**, nằm trong thư viện `stdlib.h`:
- `atoi(s)`: chuỗi → `int`
- `atoll(s)`: chuỗi → `long long`
- `atof(s)`: chuỗi → `double`

## 1. Ví dụ
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = atoi("123");
    long long b = atoll("9000000000");
    double c = atof("3.14");
    printf("%d\n", a + 1);
    printf("%lld\n", b * 2);
    printf("%.2f\n", c * 2);
    return 0;
}
```
```output
124
18000000000
6.28
```

## 2. Cách các hàm xử lý chuỗi
- Bỏ qua các khoảng trắng ở đầu.
- Đọc dấu `+` hoặc `-` (nếu có).
- Đọc các chữ số cho tới khi gặp ký tự không phải số.
- Nếu không đọc được số nào, trả về **0**.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d\n", atoi("   42"));
    printf("%d\n", atoi("-17abc"));
    printf("%d\n", atoi("abc"));
    printf("%d\n", atoi("12.9"));
    printf("%.1f\n", atof("2.5e3"));
    return 0;
}
```
```output
42
-17
0
12
2500.0
```
:::warn Không phân biệt được lỗi
`atoi("0")` và `atoi("abc")` đều trả về 0, nên không biết chuỗi có hợp lệ hay không. Khi cần kiểm tra lỗi, dùng `strtol` / `strtod`.
:::

## 3. strtol: chuyển đổi có kiểm tra
`strtol(s, &end, co_so)` cho biết vị trí dừng đọc qua con trỏ `end`, và hỗ trợ nhiều hệ cơ số:
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    char *end;
    long x = strtol("123abc", &end, 10);
    printf("x = %ld, phan con lai: %s\n", x, end);

    printf("%ld\n", strtol("ff", NULL, 16));
    printf("%ld\n", strtol("1011", NULL, 2));

    char s[] = "45";
    long y = strtol(s, &end, 10);
    if (*end == '\0') printf("Hop le: %ld\n", y);
    return 0;
}
```
```output
x = 123, phan con lai: abc
255
11
Hop le: 45
```

## 4. Chiều ngược lại: số thành chuỗi
Dùng `sprintf` hoặc `snprintf`:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[20];
    snprintf(s, sizeof(s), "%d", 2026);
    printf("%s co %zu chu so\n", s, strlen(s));
    return 0;
}
```
```output
2026 co 4 chu so
```

## 5. Bài tập
:::exercise Bài 1: Cho chuỗi gồm các số phân cách bởi dấu cộng, ví dụ `"12+7+30+1"`. Tính tổng.
:::solution
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "12+7+30+1";
    int tong = 0;
    for (char *p = strtok(s, "+"); p; p = strtok(NULL, "+")) tong += atoi(p);
    printf("%d\n", tong);
    return 0;
}
```
```output
50
```
:::
:::
