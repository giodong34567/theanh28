---
title: Các hàm kiểm tra loại ký tự
---
Thư viện `ctype.h` cung cấp các hàm kiểm tra loại ký tự (chữ, số, khoảng trắng…) và chuyển đổi hoa thường. Dùng chúng giúp code ngắn và dễ đọc hơn so với tự so sánh mã ASCII.

## 1. Các hàm kiểm tra
Các hàm trả về giá trị **khác 0** nếu đúng, **0** nếu sai.

| Hàm | Kiểm tra |
|---|---|
| `isalpha(c)` | Chữ cái |
| `isdigit(c)` | Chữ số `0`-`9` |
| `isalnum(c)` | Chữ cái hoặc chữ số |
| `isupper(c)` | Chữ hoa |
| `islower(c)` | Chữ thường |
| `isspace(c)` | Khoảng trắng: dấu cách, `\t`, `\n`… |
| `ispunct(c)` | Dấu câu: `. , ! ? ;` … |

## 2. Hàm chuyển đổi
- `toupper(c)`: chuyển thành chữ hoa (ký tự không phải chữ thường thì giữ nguyên).
- `tolower(c)`: chuyển thành chữ thường.

## 3. Ví dụ: thống kê ký tự
```c
#include <stdio.h>
#include <ctype.h>

int main() {
    char s[] = "Hello C 2026, xin chao!";
    int chu = 0, so = 0, cach = 0, khac = 0;
    for (int i = 0; s[i]; i++) {
        if (isalpha(s[i])) chu++;
        else if (isdigit(s[i])) so++;
        else if (isspace(s[i])) cach++;
        else khac++;
    }
    printf("Chu: %d, So: %d, Cach: %d, Khac: %d\n", chu, so, cach, khac);
    return 0;
}
```
```output
Chu: 13, So: 4, Cach: 4, Khac: 2
```

## 4. Ví dụ: đổi hoa thường
```c
#include <stdio.h>
#include <ctype.h>

int main() {
    char s[] = "Lap Trinh C";
    for (int i = 0; s[i]; i++) {
        if (isupper(s[i])) s[i] = tolower(s[i]);
        else s[i] = toupper(s[i]);
    }
    printf("%s\n", s);
    return 0;
}
```
```output
lAP tRINH c
```

## 5. Tính tổng các chữ số trong chuỗi
```c
#include <stdio.h>
#include <ctype.h>

int main() {
    char s[] = "a1b2c3d45";
    int tong = 0;
    for (int i = 0; s[i]; i++)
        if (isdigit(s[i])) tong += s[i] - '0';
    printf("%d\n", tong);
    return 0;
}
```
```output
15
```
:::warn Ký tự có dấu tiếng Việt
Các hàm trong `ctype.h` chỉ hoạt động đúng với ký tự ASCII. Chữ có dấu như "ă", "ộ" chiếm nhiều byte (UTF-8) và **không** được nhận là chữ cái.
:::

## 6. Bài tập
:::exercise Bài 1: Kiểm tra mật khẩu mạnh: dài ít nhất 8 ký tự, có chữ hoa, chữ thường và chữ số.
:::solution
```c
#include <stdio.h>
#include <ctype.h>
#include <string.h>

int main() {
    char s[100];
    scanf("%s", s);
    int hoa = 0, thuong = 0, so = 0;
    for (int i = 0; s[i]; i++) {
        if (isupper(s[i])) hoa = 1;
        else if (islower(s[i])) thuong = 1;
        else if (isdigit(s[i])) so = 1;
    }
    if (strlen(s) >= 8 && hoa && thuong && so) printf("Manh\n");
    else printf("Yeu\n");
    return 0;
}
```
```input
TheAnh282026
```
```output
Manh
```
:::
:::
