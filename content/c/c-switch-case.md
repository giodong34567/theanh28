---
title: Switch Case
---
`switch` là cách viết gọn hơn `if - else if` khi cần so sánh **một biến** với nhiều **giá trị cụ thể**.

## 1. Cú pháp
```c snippet
switch (biểu_thức) {
    case giá_trị_1:
        // ...
        break;
    case giá_trị_2:
        // ...
        break;
    default:
        // không khớp case nào
}
```
- Biểu thức phải có kiểu **số nguyên** hoặc **ký tự** (không dùng được số thực hay chuỗi).
- Giá trị sau `case` phải là **hằng số**.

## 2. Ví dụ: tên thứ trong tuần
```c
#include <stdio.h>

int main() {
    int thu;
    scanf("%d", &thu);
    switch (thu) {
        case 2: printf("Thu Hai\n"); break;
        case 3: printf("Thu Ba\n"); break;
        case 4: printf("Thu Tu\n"); break;
        case 5: printf("Thu Nam\n"); break;
        case 6: printf("Thu Sau\n"); break;
        case 7: printf("Thu Bay\n"); break;
        case 8: printf("Chu Nhat\n"); break;
        default: printf("Khong hop le\n");
    }
    return 0;
}
```
```input
5
```
```output
Thu Nam
```

## 3. Quên break: hiện tượng "rơi"
Nếu không có `break`, chương trình sẽ chạy tiếp xuống các `case` bên dưới:
```c
#include <stdio.h>

int main() {
    int x = 2;
    switch (x) {
        case 1: printf("Mot\n");
        case 2: printf("Hai\n");
        case 3: printf("Ba\n");
        default: printf("Mac dinh\n");
    }
    return 0;
}
```
```output
Hai
Ba
Mac dinh
```
Ta có thể tận dụng điều này để **gộp nhiều case** dùng chung một xử lý:
```c
#include <stdio.h>

int main() {
    int thang;
    scanf("%d", &thang);
    switch (thang) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            printf("31 ngay\n"); break;
        case 4: case 6: case 9: case 11:
            printf("30 ngay\n"); break;
        case 2:
            printf("28 hoac 29 ngay\n"); break;
        default:
            printf("Thang khong hop le\n");
    }
    return 0;
}
```
```input
9
```
```output
30 ngay
```

## 4. Bài tập
:::exercise Bài 1: Viết máy tính đơn giản: nhập `a phép_toán b` (ví dụ `6 * 7`), in kết quả. Phép toán là một trong `+ - * /`.
:::solution
```c
#include <stdio.h>

int main() {
    double a, b;
    char op;
    scanf("%lf %c %lf", &a, &op, &b);
    switch (op) {
        case '+': printf("%.2f\n", a + b); break;
        case '-': printf("%.2f\n", a - b); break;
        case '*': printf("%.2f\n", a * b); break;
        case '/':
            if (b != 0) printf("%.2f\n", a / b);
            else printf("Loi chia cho 0\n");
            break;
        default: printf("Phep toan khong hop le\n");
    }
    return 0;
}
```
```input
6 * 7
```
```output
42.00
```
:::
:::
