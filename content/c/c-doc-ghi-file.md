---
title: Đọc ghi file text
---
Dữ liệu trong biến sẽ mất khi chương trình kết thúc. Muốn **lưu lâu dài**, ta ghi dữ liệu ra file và đọc lại khi cần. Các hàm làm việc với file nằm trong `stdio.h`.

## 1. Mở và đóng file
```c snippet
FILE *f = fopen("ten_file.txt", "che_do");
// ... đọc / ghi ...
fclose(f);
```
| Chế độ | Ý nghĩa |
|---|---|
| `"r"` | Đọc. File phải tồn tại |
| `"w"` | Ghi. Tạo file mới, **xóa sạch** nội dung nếu file đã có |
| `"a"` | Ghi thêm vào cuối file |
| `"r+"`, `"w+"`, `"a+"` | Vừa đọc vừa ghi |

`fopen` trả về `NULL` nếu mở thất bại (ví dụ file không tồn tại), nên luôn kiểm tra.

## 2. Ghi file với fprintf
`fprintf` hoạt động như `printf` nhưng ghi vào file:
```c
#include <stdio.h>

int main() {
    FILE *f = fopen("diem.txt", "w");
    if (f == NULL) {
        printf("Khong mo duoc file\n");
        return 1;
    }
    fprintf(f, "3\n");
    fprintf(f, "An 7.5\n");
    fprintf(f, "Binh 9.0\n");
    fprintf(f, "Chi 8.25\n");
    fclose(f);
    printf("Da ghi file\n");
    return 0;
}
```
```output
Da ghi file
```

## 3. Đọc file với fscanf
`fscanf` hoạt động như `scanf` nhưng đọc từ file:
```c
#include <stdio.h>

int main() {
    // tạo file mẫu
    FILE *f = fopen("diem.txt", "w");
    fprintf(f, "3\nAn 7.5\nBinh 9.0\nChi 8.25\n");
    fclose(f);

    f = fopen("diem.txt", "r");
    if (f == NULL) return 1;
    int n;
    char ten[30];
    double diem, tong = 0;
    fscanf(f, "%d", &n);
    for (int i = 0; i < n; i++) {
        fscanf(f, "%s %lf", ten, &diem);
        printf("%s: %.2f\n", ten, diem);
        tong += diem;
    }
    fclose(f);
    printf("Trung binh: %.2f\n", tong / n);
    return 0;
}
```
```output
An: 7.50
Binh: 9.00
Chi: 8.25
Trung binh: 8.25
```

## 4. Đọc từng dòng với fgets
```c
#include <stdio.h>

int main() {
    FILE *f = fopen("thu.txt", "w");
    fprintf(f, "Dong thu nhat\nDong thu hai\nDong thu ba\n");
    fclose(f);

    f = fopen("thu.txt", "r");
    char dong[200];
    int stt = 1;
    while (fgets(dong, sizeof(dong), f) != NULL) {
        printf("%d: %s", stt++, dong);
    }
    fclose(f);
    return 0;
}
```
```output
1: Dong thu nhat
2: Dong thu hai
3: Dong thu ba
```

## 5. Ghi thêm vào cuối file
```c
#include <stdio.h>

int main() {
    FILE *f = fopen("nhatky.txt", "w");
    fprintf(f, "Ngay 1: hoc bien\n");
    fclose(f);

    f = fopen("nhatky.txt", "a");        // ghi thêm, không xóa nội dung cũ
    fprintf(f, "Ngay 2: hoc vong lap\n");
    fclose(f);

    f = fopen("nhatky.txt", "r");
    char dong[100];
    while (fgets(dong, sizeof(dong), f)) printf("%s", dong);
    fclose(f);
    return 0;
}
```
```output
Ngay 1: hoc bien
Ngay 2: hoc vong lap
```

## 6. Các hàm khác
| Hàm | Công dụng |
|---|---|
| `fgetc(f)` / `fputc(c, f)` | Đọc / ghi một ký tự |
| `fputs(s, f)` | Ghi một chuỗi |
| `feof(f)` | Kiểm tra đã hết file chưa |
| `rewind(f)` | Quay về đầu file |

:::warn Luôn đóng file
Quên `fclose` có thể làm dữ liệu ghi bị mất (vì còn nằm trong bộ đệm) và làm cạn số file được phép mở cùng lúc.
:::
