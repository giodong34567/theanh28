---
title: Hàm strcat() và strncat()
---
`strcat` và `strncat` dùng để **nối** một chuỗi vào cuối chuỗi khác. Cả hai nằm trong `string.h`.

## 1. strcat
`strcat(dich, nguon)` nối chuỗi nguồn vào sau chuỗi đích:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[50] = "Lap trinh";
    strcat(s, " ");
    strcat(s, "C");
    strcat(s, " co ban");
    printf("%s\n", s);
    printf("%zu\n", strlen(s));
    return 0;
}
```
```output
Lap trinh C co ban
18
```
:::warn Chuỗi đích phải đủ chỗ
Mảng đích phải đủ lớn để chứa **cả hai** chuỗi cộng thêm `'\0'`. Chuỗi đích cũng phải được khởi tạo (ví dụ `char s[50] = "";`), nếu không `strcat` sẽ tìm `'\0'` trong vùng nhớ rác.
:::

## 2. strncat
`strncat(dich, nguon, n)` chỉ nối **tối đa n ký tự** của nguồn và **luôn** thêm `'\0'` vào cuối:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[30] = "Hello ";
    strncat(s, "Worldwide", 5);
    printf("%s\n", s);
    return 0;
}
```
```output
Hello World
```

## 3. Ghép chuỗi từ nhiều phần
```c
#include <stdio.h>
#include <string.h>

int main() {
    char ho[] = "Tran", dem[] = "Thi", ten[] = "Mai";
    char hoTen[100] = "";
    strcat(hoTen, ho);
    strcat(hoTen, " ");
    strcat(hoTen, dem);
    strcat(hoTen, " ");
    strcat(hoTen, ten);
    printf("%s\n", hoTen);
    return 0;
}
```
```output
Tran Thi Mai
```

## 4. Cách khác: sprintf
`sprintf` hoạt động như `printf` nhưng ghi kết quả vào chuỗi, rất tiện khi ghép chuỗi với số. Dùng `snprintf` để giới hạn độ dài an toàn:
```c
#include <stdio.h>

int main() {
    char s[100];
    int tuoi = 20;
    double diem = 8.5;
    snprintf(s, sizeof(s), "Tuoi %d, diem %.1f", tuoi, diem);
    printf("%s\n", s);
    return 0;
}
```
```output
Tuoi 20, diem 8.5
```

## 5. Tự viết strcat
```c
#include <stdio.h>

void noi(char *dich, const char *nguon) {
    int i = 0, j = 0;
    while (dich[i]) i++;            // tìm cuối chuỗi đích
    while (nguon[j]) dich[i++] = nguon[j++];
    dich[i] = '\0';
}

int main() {
    char s[30] = "abc";
    noi(s, "xyz");
    printf("%s\n", s);
    return 0;
}
```
```output
abcxyz
```
