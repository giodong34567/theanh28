---
title: Chuỗi (mảng) ký tự
---
C không có kiểu chuỗi riêng. Chuỗi là **mảng ký tự** kết thúc bằng ký tự đặc biệt `'\0'` (null). Các hàm xử lý chuỗi nằm trong thư viện `string.h`.

## 1. Khai báo chuỗi
```c snippet
char s1[20] = "Hello";        // 5 ký tự + '\0', còn trống 14 ô
char s2[] = "Hi";             // kích thước tự tính = 3
char s3[] = {'C', 'o', 'd', 'e', '\0'};
```
Chuỗi "Hello" trong bộ nhớ:
```text
| H | e | l | l | o | \0 |
  0   1   2   3   4   5
```
:::warn Nhớ chừa chỗ cho '\0'
Chuỗi có n ký tự cần mảng ít nhất **n + 1** phần tử. Thiếu `'\0'`, các hàm như `printf("%s")` sẽ đọc tràn ra ngoài mảng.
:::

## 2. Nhập xuất chuỗi
`scanf("%s", s)` chỉ đọc đến **khoảng trắng** đầu tiên. Để đọc cả dòng có dấu cách, dùng `fgets`:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char ten[50], cau[100];
    scanf("%s", ten);           // không cần dấu & vì tên mảng đã là địa chỉ
    getchar();                  // bỏ ký tự '\n' còn lại
    fgets(cau, sizeof(cau), stdin);
    cau[strcspn(cau, "\n")] = '\0';   // xóa '\n' mà fgets giữ lại
    printf("Ten: %s\n", ten);
    printf("Cau: %s\n", cau);
    return 0;
}
```
```input
Lan
Hoc lap trinh C that vui
```
```output
Ten: Lan
Cau: Hoc lap trinh C that vui
```
:::note Không dùng gets
Hàm `gets` đã bị **loại bỏ** khỏi chuẩn C11 vì không giới hạn độ dài, rất dễ gây tràn bộ đệm. Luôn dùng `fgets`.
:::

## 3. Duyệt chuỗi
Duyệt cho tới khi gặp `'\0'`:
```c
#include <stdio.h>

int main() {
    char s[] = "Lap Trinh C";
    int hoa = 0, cach = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] >= 'A' && s[i] <= 'Z') hoa++;
        if (s[i] == ' ') cach++;
    }
    printf("Chu hoa: %d, dau cach: %d\n", hoa, cach);
    return 0;
}
```
```output
Chu hoa: 3, dau cach: 2
```

## 4. Thay đổi ký tự
```c
#include <stdio.h>

int main() {
    char s[] = "hello world";
    s[0] = 'H';
    s[6] = 'W';
    printf("%s\n", s);
    for (int i = 0; s[i]; i++)
        if (s[i] == 'o') s[i] = '0';
    printf("%s\n", s);
    return 0;
}
```
```output
Hello World
Hell0 W0rld
```

## 5. Chuỗi và con trỏ
`char *p = "abc";` tạo một con trỏ tới **chuỗi hằng**, không được phép sửa (`p[0] = 'x'` gây lỗi). Nếu cần sửa, hãy dùng mảng `char s[] = "abc";`.

## 6. Bài tập
:::exercise Bài 1: Nhập một dòng, đếm số nguyên âm (a, e, i, o, u, không phân biệt hoa thường).
:::solution
```c
#include <stdio.h>

int main() {
    char s[200];
    fgets(s, sizeof(s), stdin);
    int dem = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= 'A' && c <= 'Z') c += 32;
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') dem++;
    }
    printf("%d\n", dem);
    return 0;
}
```
```input
Hello Every One
```
```output
6
```
:::
:::
