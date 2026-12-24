---
title: Hàm strlen()
---
`strlen(s)` trả về **độ dài** chuỗi s, tức số ký tự đứng trước `'\0'` (không tính `'\0'`). Hàm nằm trong `string.h` và trả về kiểu `size_t`.

## 1. Ví dụ
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[50] = "Hello";
    printf("strlen = %zu\n", strlen(s));
    printf("sizeof = %zu\n", sizeof(s));
    printf("%zu\n", strlen(""));
    return 0;
}
```
```output
strlen = 5
sizeof = 50
0
```
:::note strlen khác sizeof
`sizeof(s)` là kích thước **mảng** (50 byte), còn `strlen(s)` là số ký tự thực sự đang có trong chuỗi (5).
:::

## 2. Tự viết hàm strlen
```c
#include <stdio.h>

int doDai(const char *s) {
    int n = 0;
    while (s[n] != '\0') n++;
    return n;
}

int main() {
    printf("%d\n", doDai("Lap trinh C"));
    return 0;
}
```
```output
11
```

## 3. Lưu ý về hiệu năng
`strlen` phải đếm từ đầu đến `'\0'` mỗi lần gọi. Viết như sau sẽ rất chậm với chuỗi dài, vì `strlen` bị gọi lại sau mỗi vòng lặp:
```c snippet
for (int i = 0; i < strlen(s); i++) { ... }   // O(n²)
```
Hãy tính trước một lần:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "abcdef";
    int n = strlen(s);           // tính 1 lần
    for (int i = n - 1; i >= 0; i--) printf("%c", s[i]);
    printf("\n");
    return 0;
}
```
```output
fedcba
```

## 4. Độ dài sau khi đọc bằng fgets
`fgets` giữ lại ký tự `'\n'` cuối dòng, làm độ dài tăng thêm 1. Cần xóa nó trước khi tính:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[100];
    fgets(s, sizeof(s), stdin);
    printf("Truoc: %zu\n", strlen(s));
    s[strcspn(s, "\n")] = '\0';
    printf("Sau: %zu\n", strlen(s));
    return 0;
}
```
```input
xin chao
```
```output
Truoc: 9
Sau: 8
```

## 5. Bài tập
:::exercise Bài 1: Nhập n từ (mỗi từ không có dấu cách), in ra từ dài nhất.
:::solution
```c
#include <stdio.h>
#include <string.h>

int main() {
    int n;
    char w[100], dai[100] = "";
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%s", w);
        if (strlen(w) > strlen(dai)) strcpy(dai, w);
    }
    printf("%s\n", dai);
    return 0;
}
```
```input
4
code viet programming c
```
```output
programming
```
:::
:::
