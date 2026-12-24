---
title: Câu lệnh Goto
---
`goto` cho phép **nhảy** tới một vị trí (nhãn) bất kỳ trong cùng hàm. Đây là câu lệnh nên biết để đọc hiểu code, nhưng **hạn chế dùng**.

## 1. Cú pháp
```c snippet
goto ten_nhan;
...
ten_nhan:
    // câu lệnh
```

## 2. Ví dụ: nhập lại khi dữ liệu không hợp lệ
```c
#include <stdio.h>

int main() {
    int n;
nhap:
    printf("Nhap so duong: ");
    scanf("%d", &n);
    if (n <= 0) {
        printf("Sai!\n");
        goto nhap;
    }
    printf("Ban da nhap %d\n", n);
    return 0;
}
```
```input
-3
0
8
```
```output
Nhap so duong: Sai!
Nhap so duong: Sai!
Nhap so duong: Ban da nhap 8
```
Cách viết này có thể thay bằng vòng lặp [do-while](c-do-while.html), rõ ràng hơn nhiều.

## 3. Thoát khỏi nhiều vòng lặp lồng nhau
Đây là tình huống hiếm hoi mà `goto` thực sự hữu ích, vì `break` chỉ thoát được một vòng lặp:
```c
#include <stdio.h>

int main() {
    // tìm cặp (i, j) đầu tiên có i * j == 42
    for (int i = 1; i <= 10; i++) {
        for (int j = 1; j <= 10; j++) {
            if (i * j == 42) {
                printf("i = %d, j = %d\n", i, j);
                goto xong;
            }
        }
    }
xong:
    printf("Ket thuc\n");
    return 0;
}
```
```output
i = 6, j = 7
Ket thuc
```

:::warn Vì sao nên hạn chế goto?
Lạm dụng `goto` khiến luồng chương trình nhảy lung tung, rất khó đọc và gỡ lỗi (gọi là "code spaghetti"). Hầu hết trường hợp nên dùng `if`, vòng lặp, `break`, `return` hoặc tách hàm.
:::
