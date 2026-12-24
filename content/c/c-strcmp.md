---
title: Hàm strcmp(), strncmp() và strcmpi()
---
Không thể so sánh hai chuỗi bằng `==` (vì `==` so sánh **địa chỉ**, không so sánh nội dung). Thay vào đó, ta dùng các hàm `strcmp`, `strncmp` trong `string.h`.

## 1. strcmp
`strcmp(s1, s2)` so sánh theo **thứ tự từ điển** (theo mã ASCII từng ký tự) và trả về:
- `0` nếu hai chuỗi giống nhau,
- số **âm** nếu s1 đứng trước s2,
- số **dương** nếu s1 đứng sau s2.

```c
#include <stdio.h>
#include <string.h>

int main() {
    printf("%d\n", strcmp("abc", "abc") == 0);
    printf("%d\n", strcmp("abc", "abd") < 0);
    printf("%d\n", strcmp("b", "abc") > 0);
    printf("%d\n", strcmp("ab", "abc") < 0);
    printf("%d\n", strcmp("Z", "a") < 0);
    return 0;
}
```
```output
1
1
1
1
1
```
:::note
- `"ab"` đứng trước `"abc"` vì nó là phần đầu của `"abc"`.
- `"Z"` đứng trước `"a"` vì mã của chữ hoa (65-90) nhỏ hơn chữ thường (97-122).
- Chuẩn C chỉ đảm bảo **dấu** (âm, 0, dương) của kết quả, không đảm bảo giá trị cụ thể, nên hãy so sánh với 0.
:::

## 2. Ví dụ: kiểm tra mật khẩu
```c
#include <stdio.h>
#include <string.h>

int main() {
    char mk[50];
    scanf("%s", mk);
    if (strcmp(mk, "admin123") == 0) printf("Dang nhap thanh cong\n");
    else printf("Sai mat khau\n");
    return 0;
}
```
```input
admin123
```
```output
Dang nhap thanh cong
```

## 3. strncmp: so sánh n ký tự đầu
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "https://codeviet.vn";
    if (strncmp(s, "https", 5) == 0) printf("Ket noi bao mat\n");
    printf("%d\n", strncmp("lap trinh", "lap rap", 4) == 0);
    return 0;
}
```
```output
Ket noi bao mat
1
```

## 4. strcmpi: so sánh không phân biệt hoa thường
`strcmpi` (hoặc `stricmp`) **không thuộc chuẩn C**, chỉ có trên một số trình biên dịch Windows (Dev-C++, MinGW, Visual Studio):
```c snippet
strcmpi("Hello", "HELLO");   // trả về 0 trên Windows
```
Trên Linux/macOS (GCC, Clang), hàm tương đương là `strcasecmp` trong `strings.h`. Để code chạy được ở **mọi nơi**, tự viết hàm như sau:
```c
#include <stdio.h>
#include <ctype.h>

int soSanhKhongPhanBiet(const char *a, const char *b) {
    while (*a && tolower((unsigned char)*a) == tolower((unsigned char)*b)) {
        a++;
        b++;
    }
    return tolower((unsigned char)*a) - tolower((unsigned char)*b);
}

int main() {
    printf("%d\n", soSanhKhongPhanBiet("Hello", "HELLO") == 0);
    printf("%d\n", soSanhKhongPhanBiet("Apple", "banana") < 0);
    return 0;
}
```
```output
1
1
```

## 5. Bài tập
:::exercise Bài 1: Nhập n tên (không dấu cách), in ra tên đứng đầu theo thứ tự từ điển.
:::solution
```c
#include <stdio.h>
#include <string.h>

int main() {
    int n;
    char s[50], minS[50];
    scanf("%d", &n);
    scanf("%s", minS);
    for (int i = 1; i < n; i++) {
        scanf("%s", s);
        if (strcmp(s, minS) < 0) strcpy(minS, s);
    }
    printf("%s\n", minS);
    return 0;
}
```
```input
4
Nam Binh Lan Anh
```
```output
Anh
```
:::
:::
