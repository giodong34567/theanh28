---
title: Bảng mã ASCII
---
Máy tính chỉ lưu được số. Để lưu ký tự, mỗi ký tự được gán một mã số theo **bảng mã ASCII**. Trong C, kiểu `char` thực chất lưu mã số này.

## 1. Các khoảng mã cần nhớ
| Ký tự | Mã ASCII |
|---|---|
| `'0'` đến `'9'` | 48 đến 57 |
| `'A'` đến `'Z'` | 65 đến 90 |
| `'a'` đến `'z'` | 97 đến 122 |
| Dấu cách `' '` | 32 |
| Xuống dòng `'\n'` | 10 |

Chữ thường lớn hơn chữ hoa tương ứng đúng **32** đơn vị: `'a' - 'A'` = 32.

## 2. In mã ASCII
```c
#include <stdio.h>

int main() {
    char c = 'a';
    printf("%c = %d\n", c, c);
    printf("%d = %c\n", 90, 90);
    for (char ch = 'A'; ch <= 'E'; ch++) {
        printf("%c:%d ", ch, ch);
    }
    printf("\n");
    return 0;
}
```
```output
a = 97
90 = Z
A:65 B:66 C:67 D:68 E:69
```

## 3. Chuyển hoa thường và chữ số
```c
#include <stdio.h>

int main() {
    char c = 'g';
    char hoa = c - 32;          // hoặc c - 'a' + 'A'
    char thuong = 'Q' + 32;
    char so = '7';
    printf("%c %c\n", hoa, thuong);
    printf("%d\n", so - '0');   // ký tự '7' -> số 7
    printf("%c\n", 5 + '0');    // số 5 -> ký tự '5'
    return 0;
}
```
```output
G q
7
5
```

## 4. Kiểm tra loại ký tự
```c
#include <stdio.h>

int main() {
    char c;
    scanf("%c", &c);
    if (c >= 'a' && c <= 'z') printf("Chu thuong\n");
    else if (c >= 'A' && c <= 'Z') printf("Chu hoa\n");
    else if (c >= '0' && c <= '9') printf("Chu so\n");
    else printf("Ky tu khac\n");
    return 0;
}
```
```input
K
```
```output
Chu hoa
```
Thư viện `ctype.h` có sẵn các hàm làm việc này, xem bài [Các hàm kiểm tra loại ký tự](c-ham-kiem-tra-ky-tu.html).

## 5. Bài tập
:::exercise Bài 1: Nhập một chữ cái, nếu là chữ thường thì in chữ hoa và ngược lại.
:::solution
```c
#include <stdio.h>

int main() {
    char c;
    scanf("%c", &c);
    if (c >= 'a' && c <= 'z') c -= 32;
    else if (c >= 'A' && c <= 'Z') c += 32;
    printf("%c\n", c);
    return 0;
}
```
```input
m
```
```output
M
```
:::
:::
