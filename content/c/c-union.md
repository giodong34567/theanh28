---
title: Union
---
**Union** có cú pháp giống struct, nhưng tất cả các trường **dùng chung một vùng nhớ**. Tại một thời điểm, union chỉ lưu được giá trị của **một** trường.

## 1. Khai báo và kích thước
```c
#include <stdio.h>

struct S {
    int i;
    double d;
    char c;
};

union U {
    int i;
    double d;
    char c;
};

int main() {
    printf("sizeof(struct S) = %zu\n", sizeof(struct S));
    printf("sizeof(union U)  = %zu\n", sizeof(union U));
    return 0;
}
```
```output
sizeof(struct S) = 24
sizeof(union U)  = 8
```
- Struct cần chỗ cho **tất cả** các trường (cộng thêm phần đệm để căn lề bộ nhớ).
- Union chỉ cần chỗ bằng trường **lớn nhất** (ở đây là `double` 8 byte).

## 2. Các trường ghi đè lên nhau
```c
#include <stdio.h>

union U {
    int i;
    float f;
};

int main() {
    union U u;
    u.i = 65;
    printf("u.i = %d\n", u.i);
    u.f = 2.5f;               // ghi đè lên vùng nhớ của u.i
    printf("u.f = %.1f\n", u.f);
    printf("u.i bay gio = %d\n", u.i);
    return 0;
}
```
```output
u.i = 65
u.f = 2.5
u.i bay gio = 1075838976
```
Sau khi gán `u.f`, giá trị `u.i` trở thành vô nghĩa, vì cùng 4 byte đó giờ đang biểu diễn một số thực.

## 3. Ứng dụng: dữ liệu nhiều dạng
Kết hợp union với một biến đánh dấu "đang lưu kiểu gì" để tiết kiệm bộ nhớ:
```c
#include <stdio.h>

typedef enum { SO_NGUYEN, SO_THUC, KY_TU } Loai;

typedef struct {
    Loai loai;
    union {
        int i;
        double d;
        char c;
    } gt;
} GiaTri;

void in(GiaTri v) {
    switch (v.loai) {
        case SO_NGUYEN: printf("int: %d\n", v.gt.i); break;
        case SO_THUC:   printf("double: %.2f\n", v.gt.d); break;
        case KY_TU:     printf("char: %c\n", v.gt.c); break;
    }
}

int main() {
    GiaTri a[3];
    a[0].loai = SO_NGUYEN; a[0].gt.i = 42;
    a[1].loai = SO_THUC;   a[1].gt.d = 3.14;
    a[2].loai = KY_TU;     a[2].gt.c = 'Z';
    for (int k = 0; k < 3; k++) in(a[k]);
    return 0;
}
```
```output
int: 42
double: 3.14
char: Z
```
:::note enum
`enum` tạo một tập các hằng số nguyên có tên: `SO_NGUYEN = 0`, `SO_THUC = 1`, `KY_TU = 2`. Nó giúp code dễ đọc hơn so với dùng số trực tiếp.
:::

## 4. So sánh struct và union
| | struct | union |
|---|---|---|
| Bộ nhớ | Tổng các trường (cộng phần đệm) | Bằng trường lớn nhất |
| Lưu đồng thời | Tất cả các trường | Chỉ một trường |
| Dùng khi | Gom dữ liệu liên quan | Một giá trị có thể thuộc nhiều kiểu |
