---
title: Hàm strtok()
---
`strtok` dùng để **tách chuỗi** thành các phần (token) dựa trên các ký tự phân cách, ví dụ tách câu thành các từ, tách dữ liệu CSV theo dấu phẩy.

## 1. Cách dùng
- Lần gọi **đầu tiên**: `strtok(s, "phân_cách")` trả về token đầu tiên.
- Các lần gọi **tiếp theo**: `strtok(NULL, "phân_cách")` để lấy token kế tiếp.
- Khi hết token, hàm trả về `NULL`.

```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "hoc   lap trinh  C";
    char *tu = strtok(s, " ");
    while (tu != NULL) {
        printf("[%s]\n", tu);
        tu = strtok(NULL, " ");
    }
    return 0;
}
```
```output
[hoc]
[lap]
[trinh]
[C]
```
Các dấu cách liên tiếp được tự động bỏ qua, không tạo ra token rỗng.

## 2. Nhiều ký tự phân cách
Chuỗi thứ hai là **tập** các ký tự phân cách, mỗi ký tự trong đó đều có tác dụng:
```c
#include <stdio.h>
#include <string.h>
#include <stdlib.h>

int main() {
    char s[] = "10, 20;30 ,40";
    int tong = 0;
    for (char *p = strtok(s, ",; "); p != NULL; p = strtok(NULL, ",; ")) {
        tong += atoi(p);
    }
    printf("Tong = %d\n", tong);
    return 0;
}
```
```output
Tong = 100
```

## 3. Lưu các từ vào mảng
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "Nguyen Van Binh";
    char tu[10][30];
    int n = 0;
    for (char *p = strtok(s, " "); p; p = strtok(NULL, " ")) {
        strcpy(tu[n++], p);
    }
    printf("So tu: %d\n", n);
    printf("Ten: %s\n", tu[n - 1]);
    printf("Ho: %s\n", tu[0]);
    return 0;
}
```
```output
So tu: 3
Ten: Binh
Ho: Nguyen
```

:::warn strtok thay đổi chuỗi gốc
`strtok` ghi `'\0'` đè lên các ký tự phân cách, nên chuỗi gốc bị **phá hỏng**. Nếu còn cần dùng chuỗi gốc, hãy sao chép ra trước bằng `strcpy`. Ngoài ra không dùng `strtok` trên chuỗi hằng (`char *s = "..."`).
:::

## 4. Bài tập
:::exercise Bài 1: Nhập một câu, in các từ theo thứ tự ngược lại.
:::solution
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[200], tu[50][50];
    int n = 0;
    fgets(s, sizeof(s), stdin);
    for (char *p = strtok(s, " \n"); p; p = strtok(NULL, " \n")) strcpy(tu[n++], p);
    for (int i = n - 1; i >= 0; i--) printf("%s ", tu[i]);
    printf("\n");
    return 0;
}
```
```input
toi yeu lap trinh
```
```output
trinh lap yeu toi
```
:::
:::
