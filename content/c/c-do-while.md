---
title: Vòng lặp Do-While
---
`do-while` giống `while` nhưng kiểm tra điều kiện **sau** mỗi lần lặp, vì vậy thân vòng lặp luôn được chạy **ít nhất một lần**.

## 1. Cú pháp
```c snippet
do {
    // thân vòng lặp
} while (điều_kiện);   // chú ý dấu ; ở cuối
```

## 2. So sánh while và do-while
```c
#include <stdio.h>

int main() {
    int i = 10;
    while (i < 5) {
        printf("while %d\n", i);
    }
    do {
        printf("do-while %d\n", i);
    } while (i < 5);
    return 0;
}
```
```output
do-while 10
```
Điều kiện `i < 5` sai ngay từ đầu: `while` không chạy lần nào, còn `do-while` vẫn chạy một lần.

## 3. Ứng dụng: kiểm tra dữ liệu nhập
```c
#include <stdio.h>

int main() {
    int diem;
    do {
        printf("Nhap diem (0-10): ");
        scanf("%d", &diem);
    } while (diem < 0 || diem > 10);
    printf("\nDiem hop le: %d\n", diem);
    return 0;
}
```
```input
15
-1
9
```
```output
Nhap diem (0-10): Nhap diem (0-10): Nhap diem (0-10): 
Diem hop le: 9
```

## 4. Ứng dụng: menu chương trình
```c
#include <stdio.h>

int main() {
    int chon;
    do {
        printf("1. Chao | 2. Tam biet | 0. Thoat\n");
        scanf("%d", &chon);
        if (chon == 1) printf("Xin chao!\n");
        else if (chon == 2) printf("Tam biet!\n");
    } while (chon != 0);
    return 0;
}
```
```input
1
2
0
```
```output
1. Chao | 2. Tam biet | 0. Thoat
Xin chao!
1. Chao | 2. Tam biet | 0. Thoat
Tam biet!
1. Chao | 2. Tam biet | 0. Thoat
```

## 5. Bài tập
:::exercise Bài 1: Nhập số nguyên n (có thể bằng 0), đếm số chữ số của n bằng do-while.
:::solution
```c
#include <stdio.h>

int main() {
    int n, dem = 0;
    scanf("%d", &n);
    if (n < 0) n = -n;
    do {
        dem++;
        n /= 10;
    } while (n > 0);
    printf("%d\n", dem);
    return 0;
}
```
```input
0
```
```output
1
```
Nhờ `do-while`, trường hợp n = 0 cho kết quả đúng là 1 mà không cần xử lý riêng.
:::
:::
