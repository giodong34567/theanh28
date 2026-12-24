---
title: Phạm vi của biến
---
**Phạm vi** (scope) của biến là vùng code mà biến đó có thể được sử dụng. Hiểu phạm vi giúp tránh lỗi đặt trùng tên và lỗi dùng biến ngoài vùng hợp lệ.

## 1. Biến cục bộ
Biến khai báo **trong một khối** `{ }` (trong hàm, trong `if`, trong vòng lặp) chỉ dùng được bên trong khối đó, và bị hủy khi ra khỏi khối.
```c
#include <stdio.h>

void ham() {
    int x = 10;       // x chỉ tồn tại trong ham()
    printf("x trong ham = %d\n", x);
}

int main() {
    ham();
    for (int i = 0; i < 2; i++) {
        int binhPhuong = i * i;    // chỉ tồn tại trong vòng for
        printf("%d ", binhPhuong);
    }
    printf("\n");
    // printf("%d", i);  <- lỗi: i không còn tồn tại
    return 0;
}
```
```output
x trong ham = 10
0 1
```

## 2. Biến toàn cục
Biến khai báo **ngoài mọi hàm** dùng được ở mọi hàm phía dưới nó, tồn tại suốt chương trình và được **tự động khởi tạo bằng 0**.
```c
#include <stdio.h>

int dem;   // biến toàn cục, giá trị ban đầu = 0

void tang() {
    dem++;
}

int main() {
    tang();
    tang();
    tang();
    printf("dem = %d\n", dem);
    return 0;
}
```
```output
dem = 3
```
:::tip Khi nào dùng biến toàn cục?
Biến toàn cục tiện cho mảng lớn (vì không bị giới hạn bởi stack) trong bài thi lập trình. Nhưng trong chương trình thực tế nên hạn chế, vì hàm nào cũng sửa được nên rất khó kiểm soát.
:::

## 3. Trùng tên: biến trong che biến ngoài
```c
#include <stdio.h>

int x = 1;

int main() {
    printf("%d\n", x);       // biến toàn cục
    int x = 2;
    printf("%d\n", x);       // biến cục bộ của main
    {
        int x = 3;
        printf("%d\n", x);   // biến trong khối
    }
    printf("%d\n", x);
    return 0;
}
```
```output
1
2
3
2
```

## 4. Biến static
Biến cục bộ có từ khóa `static` chỉ được khởi tạo **một lần** và **giữ giá trị** giữa các lần gọi hàm:
```c
#include <stdio.h>

void goi() {
    static int soLan = 0;
    int thuong = 0;
    soLan++;
    thuong++;
    printf("static = %d, thuong = %d\n", soLan, thuong);
}

int main() {
    goi();
    goi();
    goi();
    return 0;
}
```
```output
static = 1, thuong = 1
static = 2, thuong = 1
static = 3, thuong = 1
```

## 5. Tóm tắt
| Loại biến | Khai báo ở | Phạm vi | Thời gian sống | Giá trị mặc định |
|---|---|---|---|---|
| Cục bộ | Trong khối | Trong khối | Đến khi ra khỏi khối | Rác |
| Toàn cục | Ngoài hàm | Cả file | Suốt chương trình | 0 |
| Static cục bộ | Trong hàm | Trong hàm | Suốt chương trình | 0 |
