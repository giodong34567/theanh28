---
title: Con trỏ kiểu cấu trúc
---
Con trỏ có thể trỏ tới một biến struct. Kỹ thuật này dùng rất nhiều khi truyền struct vào hàm (để sửa trực tiếp và tránh sao chép dữ liệu lớn) và khi cấp phát struct động.

## 1. Toán tử mũi tên `->`
Với con trỏ `p` trỏ tới struct, truy cập trường bằng `p->truong`, tương đương `(*p).truong`:
```c
#include <stdio.h>

typedef struct {
    char ten[30];
    int tuoi;
} Nguoi;

int main() {
    Nguoi a = {"Lan", 20};
    Nguoi *p = &a;
    printf("%s %d\n", p->ten, p->tuoi);
    printf("%s %d\n", (*p).ten, (*p).tuoi);
    p->tuoi = 21;
    printf("%d\n", a.tuoi);
    return 0;
}
```
```output
Lan 20
Lan 20
21
```
:::warn Dấu ngoặc trong `(*p).ten`
Toán tử `.` có độ ưu tiên cao hơn `*`, nên `*p.ten` bị hiểu là `*(p.ten)` và gây lỗi. Vì vậy người ta dùng `->` cho gọn.
:::

## 2. Truyền con trỏ struct vào hàm
```c
#include <stdio.h>

typedef struct {
    char ten[30];
    double diem;
} SinhVien;

void congDiem(SinhVien *sv, double them) {
    sv->diem += them;
    if (sv->diem > 10) sv->diem = 10;
}

void in(const SinhVien *sv) {
    printf("%s: %.1f\n", sv->ten, sv->diem);
}

int main() {
    SinhVien a = {"Binh", 8.5};
    congDiem(&a, 1.0);
    in(&a);
    congDiem(&a, 2.0);
    in(&a);
    return 0;
}
```
```output
Binh: 9.5
Binh: 10.0
```
:::tip Dùng `const` khi chỉ đọc
Hàm `in` nhận `const SinhVien *` để cam kết không sửa dữ liệu, vừa nhanh (không sao chép struct) vừa an toàn.
:::

## 3. Cấp phát struct động
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char ten[30];
    int tuoi;
} Nguoi;

int main() {
    int n = 3;
    Nguoi *ds = malloc(n * sizeof(Nguoi));
    char *ten[] = {"An", "Binh", "Chi"};
    for (int i = 0; i < n; i++) {
        strcpy(ds[i].ten, ten[i]);
        ds[i].tuoi = 18 + i;
    }
    for (Nguoi *p = ds; p < ds + n; p++) printf("%s-%d ", p->ten, p->tuoi);
    printf("\n");
    free(ds);
    return 0;
}
```
```output
An-18 Binh-19 Chi-20
```

## 4. Struct tự tham chiếu
Struct có thể chứa con trỏ tới chính kiểu của nó. Đây là nền tảng của **danh sách liên kết**:
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int giaTri;
    struct Node *tiep;
} Node;

int main() {
    Node *dau = NULL;
    for (int i = 3; i >= 1; i--) {      // thêm vào đầu danh sách
        Node *m = malloc(sizeof(Node));
        m->giaTri = i * 10;
        m->tiep = dau;
        dau = m;
    }
    for (Node *p = dau; p != NULL; p = p->tiep) printf("%d -> ", p->giaTri);
    printf("NULL\n");
    while (dau) { Node *t = dau; dau = dau->tiep; free(t); }
    return 0;
}
```
```output
10 -> 20 -> 30 -> NULL
```
