---
title: Hàm strlwr() và strupr()
---
`strlwr(s)` chuyển cả chuỗi thành **chữ thường**, `strupr(s)` chuyển thành **chữ hoa**. Hai hàm này rất tiện nhưng có một điểm quan trọng cần biết.

## 1. Không phải hàm chuẩn
`strlwr` và `strupr` **không thuộc chuẩn C**. Chúng chỉ có trên một số trình biên dịch Windows (Dev-C++, Code::Blocks với MinGW, Visual Studio):
```c snippet
#include <string.h>

char s[] = "Hello World";
strupr(s);   // "HELLO WORLD"   (chỉ chạy trên Windows)
strlwr(s);   // "hello world"
```
Trên Linux, macOS hoặc các trang chấm bài online dùng GCC, code trên sẽ **báo lỗi** không tìm thấy hàm.

## 2. Tự viết hàm thay thế
Cách an toàn là tự viết bằng `tolower` / `toupper` trong `ctype.h`, chạy được ở mọi nơi:
```c
#include <stdio.h>
#include <ctype.h>

void chuThuong(char *s) {
    for (int i = 0; s[i]; i++) s[i] = tolower((unsigned char)s[i]);
}

void chuHoa(char *s) {
    for (int i = 0; s[i]; i++) s[i] = toupper((unsigned char)s[i]);
}

int main() {
    char s[] = "Lap Trinh C 2026";
    chuHoa(s);
    printf("%s\n", s);
    chuThuong(s);
    printf("%s\n", s);
    return 0;
}
```
```output
LAP TRINH C 2026
lap trinh c 2026
```
Các ký tự không phải chữ cái (số, dấu cách) được giữ nguyên.

## 3. Viết hoa chữ cái đầu mỗi từ
```c
#include <stdio.h>
#include <ctype.h>

int main() {
    char s[] = "hoc lap TRINH c";
    for (int i = 0; s[i]; i++) {
        if (i == 0 || s[i - 1] == ' ') s[i] = toupper((unsigned char)s[i]);
        else s[i] = tolower((unsigned char)s[i]);
    }
    printf("%s\n", s);
    return 0;
}
```
```output
Hoc Lap Trinh C
```
Kỹ thuật này được dùng trong bài [Chuẩn hóa tên](c-chuan-hoa-ten-email.html).

:::tip Vì sao ép kiểu `(unsigned char)`?
Với ký tự có mã lớn hơn 127 (ví dụ chữ có dấu UTF-8), `char` có thể mang giá trị âm. Truyền số âm vào `tolower` là hành vi không xác định, nên ép sang `unsigned char` cho an toàn.
:::
