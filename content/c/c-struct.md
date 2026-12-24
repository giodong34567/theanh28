---
title: Struct - Kiểu cấu trúc
---
**Struct** (cấu trúc) cho phép gom nhiều dữ liệu **khác kiểu** liên quan đến nhau thành một kiểu mới. Ví dụ một sinh viên có mã, tên, tuổi, điểm: thay vì 4 biến rời rạc, ta tạo kiểu `SinhVien`.

## 1. Định nghĩa struct
```c snippet
struct SinhVien {
    char ma[10];
    char ten[50];
    int tuoi;
    double diem;
};
```
Mỗi thành phần bên trong gọi là một **trường** (field, member). Nhớ dấu `;` sau dấu `}`.

## 2. Khai báo và truy cập
Dùng toán tử **chấm** `.` để truy cập trường:
```c
#include <stdio.h>
#include <string.h>

struct SinhVien {
    char ma[10];
    char ten[50];
    int tuoi;
    double diem;
};

int main() {
    struct SinhVien a = {"SV01", "Nguyen Van An", 19, 8.5};
    struct SinhVien b;
    strcpy(b.ma, "SV02");
    strcpy(b.ten, "Tran Thi Binh");
    b.tuoi = 20;
    b.diem = 9.0;

    printf("%s | %s | %d | %.1f\n", a.ma, a.ten, a.tuoi, a.diem);
    printf("%s | %s | %d | %.1f\n", b.ma, b.ten, b.tuoi, b.diem);
    return 0;
}
```
```output
SV01 | Nguyen Van An | 19 | 8.5
SV02 | Tran Thi Binh | 20 | 9.0
```
:::note Gán chuỗi trong struct
Trường kiểu mảng ký tự không gán được bằng `=` sau khi khai báo, phải dùng `strcpy`. Tuy nhiên gán **cả struct** thì được: `b = a;` sao chép toàn bộ các trường.
:::

## 3. Dùng typedef cho gọn
```c
#include <stdio.h>

typedef struct {
    int x, y;
} Diem;

int main() {
    Diem a = {3, 4};
    Diem b = a;          // sao chép toàn bộ
    b.x = 10;
    printf("a = (%d, %d)\n", a.x, a.y);
    printf("b = (%d, %d)\n", b.x, b.y);
    return 0;
}
```
```output
a = (3, 4)
b = (10, 4)
```

## 4. Nhập xuất struct bằng hàm
```c
#include <stdio.h>
#include <string.h>

typedef struct {
    char ten[50];
    int tuoi;
    double diem;
} SinhVien;

SinhVien nhap() {
    SinhVien sv;
    fgets(sv.ten, sizeof(sv.ten), stdin);
    sv.ten[strcspn(sv.ten, "\n")] = '\0';
    scanf("%d %lf", &sv.tuoi, &sv.diem);
    return sv;
}

void in(SinhVien sv) {
    printf("%s, %d tuoi, diem %.2f\n", sv.ten, sv.tuoi, sv.diem);
}

int main() {
    SinhVien sv = nhap();
    in(sv);
    return 0;
}
```
```input
Le Hoang Nam
21 7.75
```
```output
Le Hoang Nam, 21 tuoi, diem 7.75
```

## 5. Struct lồng nhau
```c
#include <stdio.h>

typedef struct {
    int ngay, thang, nam;
} Ngay;

typedef struct {
    char ten[50];
    Ngay sinh;
} Nguoi;

int main() {
    Nguoi p = {"Mai", {15, 8, 2005}};
    printf("%s sinh ngay %02d/%02d/%d\n", p.ten, p.sinh.ngay, p.sinh.thang, p.sinh.nam);
    return 0;
}
```
```output
Mai sinh ngay 15/08/2005
```

## 6. Bài tập
:::exercise Bài 1: Định nghĩa struct `PhanSo` gồm tử và mẫu. Viết hàm cộng hai phân số và rút gọn kết quả.
:::solution
```c
#include <stdio.h>

typedef struct { int tu, mau; } PhanSo;

int ucln(int a, int b) {
    while (b) { int r = a % b; a = b; b = r; }
    return a < 0 ? -a : a;
}

PhanSo cong(PhanSo a, PhanSo b) {
    PhanSo c = {a.tu * b.mau + b.tu * a.mau, a.mau * b.mau};
    int g = ucln(c.tu, c.mau);
    c.tu /= g;
    c.mau /= g;
    return c;
}

int main() {
    PhanSo a = {1, 6}, b = {1, 3};
    PhanSo c = cong(a, b);
    printf("%d/%d\n", c.tu, c.mau);
    return 0;
}
```
```output
1/2
```
:::
:::
