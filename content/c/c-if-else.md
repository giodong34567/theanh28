---
title: If Else
---
Câu lệnh `if` cho phép chương trình **ra quyết định**: chỉ thực hiện một đoạn code khi điều kiện đúng.

## 1. Câu lệnh if
```c snippet
if (điều_kiện) {
    // chạy khi điều kiện đúng (khác 0)
}
```
```c
#include <stdio.h>

int main() {
    int diem;
    scanf("%d", &diem);
    if (diem >= 5) {
        printf("Ban da qua mon\n");
    }
    printf("Ket thuc\n");
    return 0;
}
```
```input
7
```
```output
Ban da qua mon
Ket thuc
```
Trong C, mọi giá trị **khác 0** được coi là đúng, giá trị **0** là sai.

## 2. Câu lệnh if - else
`else` chạy khi điều kiện sai:
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("%d la so chan\n", n);
    } else {
        printf("%d la so le\n", n);
    }
    return 0;
}
```
```input
13
```
```output
13 la so le
```
:::tip Ngoặc nhọn
Nếu thân `if` chỉ có **một câu lệnh** thì có thể bỏ `{}`. Tuy nhiên nên luôn viết `{}` để tránh lỗi khi thêm lệnh sau này.
:::

## 3. Kết hợp nhiều điều kiện
```c
#include <stdio.h>

int main() {
    int nam;
    scanf("%d", &nam);
    if ((nam % 4 == 0 && nam % 100 != 0) || nam % 400 == 0) {
        printf("%d la nam nhuan\n", nam);
    } else {
        printf("%d khong phai nam nhuan\n", nam);
    }
    return 0;
}
```
```input
2024
```
```output
2024 la nam nhuan
```

## 4. If lồng nhau
```c
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max;
    if (a > b) {
        if (a > c) max = a;
        else max = c;
    } else {
        if (b > c) max = b;
        else max = c;
    }
    printf("Max = %d\n", max);
    return 0;
}
```
```input
4 9 2
```
```output
Max = 9
```
:::warn Dấu chấm phẩy sau if
`if (n > 0);` có dấu `;` ngay sau điều kiện nghĩa là "nếu đúng thì không làm gì", khối lệnh phía sau sẽ **luôn** chạy.
:::

## 5. Bài tập
:::exercise Bài 1: Nhập 3 cạnh, kiểm tra có tạo thành tam giác không (tổng hai cạnh bất kỳ lớn hơn cạnh còn lại).
:::solution
```c
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    if (a + b > c && a + c > b && b + c > a) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
```
```input
3 4 8
```
```output
NO
```
:::
:::
