---
title: Hàm strcpy() và strncpy()
---
Trong C, không thể gán chuỗi bằng dấu `=` (ví dụ `s = "abc";` là lỗi với mảng). Để sao chép chuỗi, ta dùng `strcpy` và `strncpy` trong `string.h`.

## 1. strcpy
`strcpy(dich, nguon)` sao chép toàn bộ chuỗi nguồn (kể cả `'\0'`) vào chuỗi đích.
```c
#include <stdio.h>
#include <string.h>

int main() {
    char a[50] = "Hello";
    char b[50];
    strcpy(b, a);
    printf("b = %s\n", b);
    strcpy(a, "Lap trinh C");   // "gán" chuỗi mới cho a
    printf("a = %s\n", a);
    return 0;
}
```
```output
b = Hello
a = Lap trinh C
```
:::warn Chuỗi đích phải đủ lớn
`strcpy` **không** kiểm tra kích thước. Nếu chuỗi đích nhỏ hơn chuỗi nguồn, dữ liệu sẽ bị ghi tràn sang vùng nhớ khác (buffer overflow), một lỗi bảo mật nghiêm trọng.
:::

## 2. strncpy
`strncpy(dich, nguon, n)` sao chép **tối đa n ký tự**:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char nguon[] = "Programming";
    char dich[20];
    strncpy(dich, nguon, 7);
    dich[7] = '\0';              // tự thêm '\0'
    printf("%s\n", dich);
    return 0;
}
```
```output
Program
```
:::note strncpy không tự thêm '\0'
Nếu chuỗi nguồn dài hơn hoặc bằng n, `strncpy` **không** ghi `'\0'` vào cuối. Hãy luôn tự thêm `dich[n] = '\0';` như trên.
:::

## 3. Lấy chuỗi con
Kết hợp `strncpy` với con trỏ để lấy chuỗi con từ vị trí k, dài len ký tự:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "codeviet.vn";
    char con[20];
    int k = 4, len = 4;
    strncpy(con, s + k, len);
    con[len] = '\0';
    printf("%s\n", con);
    return 0;
}
```
```output
viet
```

## 4. Tự viết strcpy
```c
#include <stdio.h>

void saoChep(char *dich, const char *nguon) {
    int i = 0;
    while (nguon[i] != '\0') {
        dich[i] = nguon[i];
        i++;
    }
    dich[i] = '\0';
}

int main() {
    char s[30];
    saoChep(s, "Xin chao");
    printf("%s\n", s);
    return 0;
}
```
```output
Xin chao
```

## 5. Bài tập
:::exercise Bài 1: Nhập họ tên đầy đủ (có dấu cách), in ra tên (từ cuối cùng).
:::solution
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[100], ten[50];
    fgets(s, sizeof(s), stdin);
    s[strcspn(s, "\n")] = '\0';
    char *p = strrchr(s, ' ');      // vị trí dấu cách cuối cùng
    strcpy(ten, p ? p + 1 : s);
    printf("%s\n", ten);
    return 0;
}
```
```input
Nguyen Van An
```
```output
An
```
`strrchr(s, c)` trả về con trỏ tới lần xuất hiện **cuối cùng** của ký tự c trong s.
:::
:::
