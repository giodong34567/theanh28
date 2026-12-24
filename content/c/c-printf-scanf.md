---
title: Printf và Scanf - Nhập xuất dữ liệu
---
`printf` dùng để in dữ liệu ra màn hình, `scanf` dùng để đọc dữ liệu người dùng nhập từ bàn phím. Cả hai nằm trong thư viện `stdio.h`.

## 1. Hàm printf
Cú pháp: `printf("chuỗi định dạng", giá_trị_1, giá_trị_2, ...);`

Trong chuỗi định dạng, mỗi **đặc tả** (bắt đầu bằng `%`) sẽ được thay bằng một giá trị theo thứ tự:

| Đặc tả | Kiểu |
|---|---|
| `%d` | `int` |
| `%lld` | `long long` |
| `%u` | `unsigned int` |
| `%f` | `float`, `double` |
| `%c` | `char` |
| `%s` | chuỗi |
| `%x` | số nguyên dạng hệ 16 |
| `%%` | in ra dấu `%` |

```c
#include <stdio.h>

int main() {
    int tuoi = 20;
    double diem = 8.756;
    char loai = 'A';
    printf("Tuoi %d, diem %f, loai %c\n", tuoi, diem, loai);
    printf("Diem lam tron 2 chu so: %.2f\n", diem);
    printf("Ti le: 50%%\n");
    return 0;
}
```
```output
Tuoi 20, diem 8.756000, loai A
Diem lam tron 2 chu so: 8.76
Ti le: 50%
```

## 2. Căn lề khi in
Thêm số vào giữa `%` và chữ cái để quy định độ rộng:
```c
#include <stdio.h>

int main() {
    printf("[%5d]\n", 42);     // căn phải, rộng 5
    printf("[%-5d]\n", 42);    // căn trái, rộng 5
    printf("[%05d]\n", 42);    // thêm số 0 phía trước
    printf("[%8.3f]\n", 3.14159);
    return 0;
}
```
```output
[   42]
[42   ]
[00042]
[   3.142]
```

## 3. Hàm scanf
Cú pháp: `scanf("đặc tả", &biến1, &biến2, ...);`. Dấu `&` lấy **địa chỉ** của biến để `scanf` ghi giá trị vào đó.
```c
#include <stdio.h>

int main() {
    int a, b;
    double x;
    scanf("%d %d", &a, &b);
    scanf("%lf", &x);
    printf("Tong = %d\n", a + b);
    printf("x = %.1f\n", x);
    return 0;
}
```
```input
3 5
2.5
```
```output
Tong = 8
x = 2.5
```
:::warn Lưu ý với scanf
- Quên dấu `&` là lỗi rất phổ biến, chương trình có thể bị crash.
- Đọc `double` phải dùng `%lf`, còn in `double` dùng `%f` hay `%lf` đều được.
:::

## 4. Đọc ký tự sau khi đọc số
Sau khi nhập số, phím Enter (`\n`) vẫn còn trong bộ đệm. Nếu tiếp theo đọc `%c`, ký tự đọc được sẽ là `\n`. Cách xử lý: thêm dấu cách trước `%c` để bỏ qua khoảng trắng.
```c
#include <stdio.h>

int main() {
    int n;
    char c;
    scanf("%d", &n);
    scanf(" %c", &c);   // có dấu cách trước %c
    printf("n = %d, c = %c\n", n, c);
    return 0;
}
```
```input
7
K
```
```output
n = 7, c = K
```

## 5. Bài tập
:::exercise Bài 1: Nhập chiều dài, chiều rộng hình chữ nhật (số thực). In chu vi và diện tích, lấy 2 chữ số sau dấu phẩy.
:::solution
```c
#include <stdio.h>

int main() {
    double d, r;
    scanf("%lf %lf", &d, &r);
    printf("Chu vi = %.2f\n", 2 * (d + r));
    printf("Dien tich = %.2f\n", d * r);
    return 0;
}
```
```input
4.5 2
```
```output
Chu vi = 13.00
Dien tich = 9.00
```
:::
:::
