---
title: Kiểu dữ liệu - Data Types
---
Mỗi giá trị trong chương trình (số nguyên, số thực, ký tự…) đều thuộc một **kiểu dữ liệu**. Kiểu dữ liệu quyết định giá trị chiếm bao nhiêu byte bộ nhớ và nằm trong khoảng nào.

## 1. Các kiểu dữ liệu cơ bản
| Kiểu | Kích thước (thường gặp) | Phạm vi / ý nghĩa | Đặc tả printf |
|---|---|---|---|
| `char` | 1 byte | Một ký tự, hoặc số từ -128 đến 127 | `%c` |
| `int` | 4 byte | Khoảng -2.1 tỷ đến 2.1 tỷ | `%d` |
| `long long` | 8 byte | Khoảng ±9.2 × 10^18 | `%lld` |
| `float` | 4 byte | Số thực, chính xác khoảng 6-7 chữ số | `%f` |
| `double` | 8 byte | Số thực, chính xác khoảng 15-16 chữ số | `%lf` (scanf), `%f` (printf) |

Thêm từ khóa `unsigned` để có kiểu **không âm**, khi đó phạm vi dương tăng gấp đôi, ví dụ `unsigned int` từ 0 đến khoảng 4.29 tỷ.

## 2. Xem kích thước bằng `sizeof`
```c
#include <stdio.h>

int main() {
    printf("char      : %zu byte\n", sizeof(char));
    printf("int       : %zu byte\n", sizeof(int));
    printf("long long : %zu byte\n", sizeof(long long));
    printf("float     : %zu byte\n", sizeof(float));
    printf("double    : %zu byte\n", sizeof(double));
    return 0;
}
```
```output
char      : 1 byte
int       : 4 byte
long long : 8 byte
float     : 4 byte
double    : 8 byte
```
:::note Kích thước phụ thuộc máy
Chuẩn C chỉ quy định kích thước **tối thiểu**. Kiểu `long` là 8 byte trên Linux 64-bit nhưng chỉ 4 byte trên Windows. Vì vậy, khi cần số nguyên lớn hãy dùng `long long`.
:::

## 3. Tràn số (overflow)
Khi giá trị vượt quá phạm vi của kiểu, kết quả sẽ sai. Đây là lỗi rất hay gặp khi tính tích hoặc tổng lớn:
```c
#include <stdio.h>

int main() {
    int a = 1000000;
    long long dung = 1LL * a * a;
    printf("%lld\n", dung);
    return 0;
}
```
```output
1000000000000
```
Nếu viết `a * a` với hai số `int`, phép nhân được thực hiện trên kiểu `int` và bị tràn trước khi gán vào `long long`. Nhân thêm `1LL` để phép tính diễn ra trên kiểu `long long`.

## 4. Kiểu số thực
```c
#include <stdio.h>

int main() {
    float f = 1.0f / 3;
    double d = 1.0 / 3;
    printf("float : %.10f\n", f);
    printf("double: %.10f\n", d);
    return 0;
}
```
```output
float : 0.3333333433
double: 0.3333333333
```
`double` chính xác hơn `float` nhiều, nên hãy ưu tiên dùng `double`.

## 5. Kiểu `char` thực chất là số
Mỗi ký tự được lưu bằng một số nguyên theo [bảng mã ASCII](c-bang-ma-ascii.html):
```c
#include <stdio.h>

int main() {
    char c = 'A';
    printf("%c co ma %d\n", c, c);
    printf("%c\n", c + 1);
    return 0;
}
```
```output
A co ma 65
B
```

## 6. Bài tập
:::exercise Bài 1: Khai báo một biến cho mỗi thông tin sau và chọn kiểu phù hợp: số học sinh của lớp, điểm trung bình, chữ cái xếp loại, dân số thế giới.
:::solution Xem đáp án
`int soHocSinh`, `double diemTB`, `char xepLoai`, `long long danSo` (dân số khoảng 8 tỷ, vượt phạm vi `int`).
:::
:::
