---
title: Sắp xếp mảng cấu trúc
---
Sắp xếp danh sách theo một hoặc nhiều tiêu chí (điểm giảm dần, tên tăng dần…) là yêu cầu rất phổ biến. Cách gọn nhất là dùng [qsort](c-qsort.html) với hàm so sánh cho struct.

## 1. Sắp xếp theo một tiêu chí
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char ten[30];
    double diem;
} SinhVien;

int theoDiemGiam(const void *a, const void *b) {
    const SinhVien *x = a, *y = b;
    if (x->diem > y->diem) return -1;
    if (x->diem < y->diem) return 1;
    return 0;
}

int main() {
    SinhVien ds[] = {{"An", 7.5}, {"Binh", 9.0}, {"Chi", 6.0}, {"Dung", 8.25}};
    int n = 4;
    qsort(ds, n, sizeof(SinhVien), theoDiemGiam);
    for (int i = 0; i < n; i++) printf("%d. %s %.2f\n", i + 1, ds[i].ten, ds[i].diem);
    return 0;
}
```
```output
1. Binh 9.00
2. Dung 8.25
3. An 7.50
4. Chi 6.00
```
:::warn Không trả về hiệu số thực
`return x->diem - y->diem;` là sai, vì hàm so sánh trả về `int` nên hiệu như 0.5 sẽ bị cắt thành 0. Hãy so sánh rồi trả về -1, 0, 1 như trên.
:::

## 2. Sắp xếp nhiều tiêu chí
Điểm giảm dần, nếu bằng điểm thì tên tăng dần theo từ điển:
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char ten[30];
    int diem;
} SinhVien;

int cmp(const void *a, const void *b) {
    const SinhVien *x = a, *y = b;
    if (x->diem != y->diem) return y->diem - x->diem;   // điểm giảm
    return strcmp(x->ten, y->ten);                      // tên tăng
}

int main() {
    SinhVien ds[] = {{"Minh", 8}, {"Anh", 9}, {"Hoa", 8}, {"Binh", 9}, {"Dat", 7}};
    int n = 5;
    qsort(ds, n, sizeof(SinhVien), cmp);
    for (int i = 0; i < n; i++) printf("%s %d\n", ds[i].ten, ds[i].diem);
    return 0;
}
```
```output
Anh 9
Binh 9
Hoa 8
Minh 8
Dat 7
```

## 3. Tự cài đặt sắp xếp
Nếu không dùng `qsort`, có thể dùng sắp xếp chọn và **đổi chỗ cả struct**:
```c
#include <stdio.h>

typedef struct {
    char ten[30];
    int tuoi;
} Nguoi;

int main() {
    Nguoi ds[] = {{"An", 25}, {"Binh", 19}, {"Chi", 31}, {"Dung", 22}};
    int n = 4;
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (ds[j].tuoi < ds[i].tuoi) {
                Nguoi t = ds[i];
                ds[i] = ds[j];
                ds[j] = t;
            }
    for (int i = 0; i < n; i++) printf("%s %d\n", ds[i].ten, ds[i].tuoi);
    return 0;
}
```
```output
Binh 19
Dung 22
An 25
Chi 31
```

## 4. Bài tập
:::exercise Bài 1: Sắp xếp danh sách sản phẩm theo giá tăng dần, nếu cùng giá thì theo tên giảm dần.
:::solution
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char ten[30]; int gia; } SanPham;

int cmp(const void *a, const void *b) {
    const SanPham *x = a, *y = b;
    if (x->gia != y->gia) return (x->gia > y->gia) - (x->gia < y->gia);
    return strcmp(y->ten, x->ten);
}

int main() {
    SanPham ds[] = {{"Vo", 12000}, {"But", 5000}, {"Tay", 5000}, {"Thuoc", 8000}};
    qsort(ds, 4, sizeof(SanPham), cmp);
    for (int i = 0; i < 4; i++) printf("%s %d\n", ds[i].ten, ds[i].gia);
    return 0;
}
```
```output
Tay 5000
But 5000
Thuoc 8000
Vo 12000
```
:::
:::
