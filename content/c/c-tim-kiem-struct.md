---
title: Tìm kiếm với cấu trúc
---
Tìm kiếm trong danh sách struct: tìm theo mã (khóa duy nhất), lọc theo điều kiện, tìm theo tên gần đúng.

## 1. Tìm theo mã
```c
#include <stdio.h>
#include <string.h>

typedef struct {
    char ma[10];
    char ten[30];
    double diem;
} SinhVien;

int timTheoMa(SinhVien ds[], int n, const char *ma) {
    for (int i = 0; i < n; i++)
        if (strcmp(ds[i].ma, ma) == 0) return i;
    return -1;
}

int main() {
    SinhVien ds[] = {{"SV01", "An", 7.5}, {"SV02", "Binh", 9.0}, {"SV03", "Chi", 6.5}};
    int n = 3;
    char *can[] = {"SV02", "SV09"};
    for (int k = 0; k < 2; k++) {
        int vt = timTheoMa(ds, n, can[k]);
        if (vt != -1) printf("%s: %s, diem %.1f\n", can[k], ds[vt].ten, ds[vt].diem);
        else printf("%s: khong tim thay\n", can[k]);
    }
    return 0;
}
```
```output
SV02: Binh, diem 9.0
SV09: khong tim thay
```

## 2. Lọc theo điều kiện
```c
#include <stdio.h>

typedef struct {
    char ten[30];
    int tuoi;
    char lop[10];
} SinhVien;

int main() {
    SinhVien ds[] = {{"An", 19, "CNTT1"}, {"Binh", 21, "CNTT2"},
                     {"Chi", 20, "CNTT1"}, {"Dung", 22, "CNTT1"}};
    int n = 4, dem = 0;
    for (int i = 0; i < n; i++) {
        if (ds[i].tuoi >= 20 && ds[i].lop[4] == '1') {
            printf("%s (%d)\n", ds[i].ten, ds[i].tuoi);
            dem++;
        }
    }
    printf("Tim thay %d sinh vien\n", dem);
    return 0;
}
```
```output
Chi (20)
Dung (22)
Tim thay 2 sinh vien
```

## 3. Tìm theo tên gần đúng
Dùng [strstr](c-strstr.html) để tìm những người có tên chứa một chuỗi con:
```c
#include <stdio.h>
#include <string.h>

typedef struct { char ten[50]; } Nguoi;

int main() {
    Nguoi ds[] = {{"Nguyen Van An"}, {"Tran Van Binh"}, {"Le Thi Chi"}, {"Pham Van Dung"}};
    char tuKhoa[] = "Van";
    for (int i = 0; i < 4; i++)
        if (strstr(ds[i].ten, tuKhoa)) printf("%s\n", ds[i].ten);
    return 0;
}
```
```output
Nguyen Van An
Tran Van Binh
Pham Van Dung
```

## 4. Tìm kiếm nhị phân trên mảng struct
Nếu danh sách đã sắp xếp theo mã, dùng `bsearch` để tìm nhanh:
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int ma; char ten[30]; } SanPham;

int cmp(const void *a, const void *b) {
    const SanPham *x = a, *y = b;
    return (x->ma > y->ma) - (x->ma < y->ma);
}

int main() {
    SanPham ds[] = {{101, "But"}, {205, "Vo"}, {310, "Thuoc"}, {420, "Cap"}};
    SanPham khoa = {310, ""};
    SanPham *p = bsearch(&khoa, ds, 4, sizeof(SanPham), cmp);
    if (p) printf("%d: %s\n", p->ma, p->ten);
    return 0;
}
```
```output
310: Thuoc
```

## 5. Bài tập
:::exercise Bài 1: Tìm sinh viên có điểm cao nhất trong một lớp cho trước. Nếu lớp không có ai, in "NONE".
:::solution
```c
#include <stdio.h>
#include <string.h>

typedef struct { char ten[30]; char lop[10]; double diem; } SinhVien;

int main() {
    SinhVien ds[] = {{"An", "A1", 7.5}, {"Binh", "A2", 9.5}, {"Chi", "A1", 8.5}, {"Dung", "A1", 6.0}};
    char lop[] = "A1";
    int best = -1;
    for (int i = 0; i < 4; i++)
        if (strcmp(ds[i].lop, lop) == 0 && (best == -1 || ds[i].diem > ds[best].diem)) best = i;
    if (best == -1) printf("NONE\n");
    else printf("%s %.1f\n", ds[best].ten, ds[best].diem);
    return 0;
}
```
```output
Chi 8.5
```
:::
:::
