---
title: If Else If
---
Khi có **nhiều hơn hai** trường hợp, ta dùng chuỗi `if - else if - else`. Chương trình kiểm tra từng điều kiện từ trên xuống và chỉ thực hiện **nhánh đầu tiên** đúng.

## 1. Cú pháp
```c snippet
if (dk1) {
    // dk1 đúng
} else if (dk2) {
    // dk1 sai, dk2 đúng
} else {
    // tất cả đều sai
}
```

## 2. Ví dụ xếp loại học lực
```c
#include <stdio.h>

int main() {
    double diem;
    scanf("%lf", &diem);
    if (diem >= 8) {
        printf("Gioi\n");
    } else if (diem >= 6.5) {
        printf("Kha\n");
    } else if (diem >= 5) {
        printf("Trung binh\n");
    } else {
        printf("Yeu\n");
    }
    return 0;
}
```
```input
7.2
```
```output
Kha
```
Với điểm 7.2, điều kiện `diem >= 8` sai, `diem >= 6.5` đúng nên in "Kha" và **bỏ qua** các nhánh còn lại. Vì thế ở nhánh thứ hai không cần viết `diem >= 6.5 && diem < 8`.

:::warn Thứ tự điều kiện rất quan trọng
Nếu đặt `diem >= 5` lên đầu, mọi điểm từ 5 trở lên đều bị xếp "Trung bình". Hãy sắp các điều kiện từ chặt nhất đến lỏng nhất.
:::

## 3. Ví dụ: dấu của một số
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n > 0) printf("Duong\n");
    else if (n < 0) printf("Am\n");
    else printf("Bang 0\n");
    return 0;
}
```
```input
-4
```
```output
Am
```

## 4. Bài tập
:::exercise Bài 1: Nhập chỉ số BMI, in ra "Gay" (dưới 18.5), "Binh thuong" (18.5 đến dưới 25), "Thua can" (25 đến dưới 30), "Beo phi" (từ 30).
:::solution
```c
#include <stdio.h>

int main() {
    double bmi;
    scanf("%lf", &bmi);
    if (bmi < 18.5) printf("Gay\n");
    else if (bmi < 25) printf("Binh thuong\n");
    else if (bmi < 30) printf("Thua can\n");
    else printf("Beo phi\n");
    return 0;
}
```
```input
26.1
```
```output
Thua can
```
:::
:::
:::exercise Bài 2: Giải phương trình bậc nhất ax + b = 0, xét đủ các trường hợp.
:::solution
```c
#include <stdio.h>

int main() {
    double a, b;
    scanf("%lf %lf", &a, &b);
    if (a != 0) printf("x = %.2f\n", -b / a);
    else if (b == 0) printf("Vo so nghiem\n");
    else printf("Vo nghiem\n");
    return 0;
}
```
```input
2 -5
```
```output
x = 2.50
```
:::
:::
