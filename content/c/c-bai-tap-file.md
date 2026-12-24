---
title: Bài tập đọc ghi file text
---
Các bài tập kết hợp đọc ghi file với những kiến thức đã học: mảng, xâu, struct. Mỗi chương trình tự tạo file đầu vào mẫu để bạn có thể chạy thử ngay.

## 1. Tổng các số trong file
Đọc tất cả các số nguyên trong file (không biết trước số lượng):
```c
#include <stdio.h>

int main() {
    FILE *f = fopen("so.txt", "w");
    fprintf(f, "5 10 15\n20\n 25 30\n");
    fclose(f);

    f = fopen("so.txt", "r");
    int x, dem = 0;
    long long tong = 0;
    while (fscanf(f, "%d", &x) == 1) {
        tong += x;
        dem++;
    }
    fclose(f);
    printf("Doc %d so, tong = %lld\n", dem, tong);
    return 0;
}
```
```output
Doc 6 so, tong = 105
```
:::tip Vòng lặp đọc file chuẩn
`while (fscanf(...) == 1)` dừng đúng lúc hết dữ liệu. Tránh viết `while (!feof(f))` vì vòng lặp đó thường chạy thừa một lần.
:::

## 2. Đếm dòng, từ và ký tự
```c
#include <stdio.h>
#include <ctype.h>

int main() {
    FILE *f = fopen("vanban.txt", "w");
    fprintf(f, "Hoc lap trinh C\nthat la thu vi\n\nCodeViet\n");
    fclose(f);

    f = fopen("vanban.txt", "r");
    int c, truoc = ' ', dong = 0, tu = 0, kyTu = 0;
    while ((c = fgetc(f)) != EOF) {
        kyTu++;
        if (c == '\n') dong++;
        if (!isspace(c) && isspace(truoc)) tu++;
        truoc = c;
    }
    fclose(f);
    printf("Dong: %d, Tu: %d, Ky tu: %d\n", dong, tu, kyTu);
    return 0;
}
```
```output
Dong: 4, Tu: 9, Ky tu: 41
```
`fgetc` trả về `int` (không phải `char`) để phân biệt được giá trị đặc biệt `EOF`.

## 3. Đọc danh sách struct, lọc và ghi ra file mới
```c
#include <stdio.h>

typedef struct {
    char ma[10];
    char ten[30];
    double diem;
} SinhVien;

int main() {
    FILE *f = fopen("sv.txt", "w");
    fprintf(f, "SV01 An 7.5\nSV02 Binh 4.0\nSV03 Chi 8.5\nSV04 Dung 3.5\n");
    fclose(f);

    SinhVien ds[100];
    int n = 0;
    f = fopen("sv.txt", "r");
    while (fscanf(f, "%s %s %lf", ds[n].ma, ds[n].ten, &ds[n].diem) == 3) n++;
    fclose(f);

    FILE *out = fopen("qua_mon.txt", "w");
    for (int i = 0; i < n; i++)
        if (ds[i].diem >= 5) fprintf(out, "%s %s %.1f\n", ds[i].ma, ds[i].ten, ds[i].diem);
    fclose(out);

    // in nội dung file kết quả
    f = fopen("qua_mon.txt", "r");
    char dong[100];
    while (fgets(dong, sizeof(dong), f)) printf("%s", dong);
    fclose(f);
    return 0;
}
```
```output
SV01 An 7.5
SV03 Chi 8.5
```

## 4. Sao chép file
```c
#include <stdio.h>

int saoChep(const char *nguon, const char *dich) {
    FILE *a = fopen(nguon, "r");
    if (!a) return 0;
    FILE *b = fopen(dich, "w");
    if (!b) { fclose(a); return 0; }
    int c;
    while ((c = fgetc(a)) != EOF) fputc(c, b);
    fclose(a);
    fclose(b);
    return 1;
}

int main() {
    FILE *f = fopen("goc.txt", "w");
    fprintf(f, "Noi dung can sao chep\n");
    fclose(f);

    if (saoChep("goc.txt", "ban_sao.txt")) {
        f = fopen("ban_sao.txt", "r");
        char s[100];
        fgets(s, sizeof(s), f);
        printf("%s", s);
        fclose(f);
    }
    if (!saoChep("khong_co.txt", "x.txt")) printf("Loi: file nguon khong ton tai\n");
    return 0;
}
```
```output
Noi dung can sao chep
Loi: file nguon khong ton tai
```

## 5. Tự luyện
:::exercise Bài 1: File chứa các số nguyên. Ghi các số nguyên tố ra file `nguyento.txt`, mỗi số một dòng.
:::solution
```c
#include <stdio.h>

int nt(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0;
    return 1;
}

int main() {
    FILE *f = fopen("input.txt", "w");
    fprintf(f, "4 7 10 13 17 20 23\n");
    fclose(f);

    FILE *in = fopen("input.txt", "r");
    FILE *out = fopen("nguyento.txt", "w");
    int x;
    while (fscanf(in, "%d", &x) == 1)
        if (nt(x)) fprintf(out, "%d\n", x);
    fclose(in);
    fclose(out);

    out = fopen("nguyento.txt", "r");
    while (fscanf(out, "%d", &x) == 1) printf("%d ", x);
    printf("\n");
    fclose(out);
    return 0;
}
```
```output
7 13 17 23
```
:::
:::
