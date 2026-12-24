---
title: Mảng cấu trúc
---
Khi quản lý nhiều đối tượng (danh sách sinh viên, sản phẩm, nhân viên…), ta dùng **mảng các struct**. Mỗi phần tử của mảng là một struct.

## 1. Khai báo và nhập xuất
```c
#include <stdio.h>
#include <string.h>

typedef struct {
    char ma[10];
    char ten[50];
    double diem;
} SinhVien;

int main() {
    int n;
    SinhVien ds[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%s", ds[i].ma);
        getchar();
        fgets(ds[i].ten, sizeof(ds[i].ten), stdin);
        ds[i].ten[strcspn(ds[i].ten, "\n")] = '\0';
        scanf("%lf", &ds[i].diem);
    }
    printf("%-6s %-20s %s\n", "Ma", "Ho ten", "Diem");
    for (int i = 0; i < n; i++)
        printf("%-6s %-20s %.2f\n", ds[i].ma, ds[i].ten, ds[i].diem);
    return 0;
}
```
```input
3
SV01
Nguyen Van An
7.5
SV02
Tran Thi Binh
9
SV03
Le Van Cuong
6.25
```
```output
Ma     Ho ten               Diem
SV01   Nguyen Van An        7.50
SV02   Tran Thi Binh        9.00
SV03   Le Van Cuong         6.25
```
:::tip In bảng thẳng hàng
`%-20s` in chuỗi căn trái trong 20 ô, giúp các cột thẳng hàng.
:::

## 2. Thống kê trên mảng struct
```c
#include <stdio.h>

typedef struct {
    char ten[30];
    double diem;
} SinhVien;

int main() {
    SinhVien ds[] = {{"An", 7.5}, {"Binh", 9.0}, {"Cuong", 4.5}, {"Dung", 8.0}};
    int n = 4;
    double tong = 0;
    int best = 0, truot = 0;
    for (int i = 0; i < n; i++) {
        tong += ds[i].diem;
        if (ds[i].diem > ds[best].diem) best = i;
        if (ds[i].diem < 5) truot++;
    }
    printf("Diem TB lop: %.2f\n", tong / n);
    printf("Cao nhat: %s (%.1f)\n", ds[best].ten, ds[best].diem);
    printf("So SV truot: %d\n", truot);
    return 0;
}
```
```output
Diem TB lop: 7.25
Cao nhat: Binh (9.0)
So SV truot: 1
```

## 3. Truyền mảng struct vào hàm
```c
#include <stdio.h>

typedef struct {
    char ten[30];
    int soLuong;
    double gia;
} SanPham;

double tongTien(SanPham ds[], int n) {
    double t = 0;
    for (int i = 0; i < n; i++) t += ds[i].soLuong * ds[i].gia;
    return t;
}

int main() {
    SanPham gio[] = {{"But", 3, 5000}, {"Vo", 5, 12000}, {"Thuoc ke", 1, 8000}};
    printf("Tong: %.0f dong\n", tongTien(gio, 3));
    return 0;
}
```
```output
Tong: 83000 dong
```

## 4. Bài tập
:::exercise Bài 1: Cho danh sách sinh viên, in ra những sinh viên có điểm từ 8 trở lên.
:::solution
```c
#include <stdio.h>

typedef struct { char ten[30]; double diem; } SinhVien;

int main() {
    SinhVien ds[] = {{"An", 7.5}, {"Binh", 9.0}, {"Chi", 8.0}, {"Dung", 6.0}};
    for (int i = 0; i < 4; i++)
        if (ds[i].diem >= 8) printf("%s %.1f\n", ds[i].ten, ds[i].diem);
    return 0;
}
```
```output
Binh 9.0
Chi 8.0
```
:::
:::
