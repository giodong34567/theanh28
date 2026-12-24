---
title: Hàm
---
Hàm (function) là một khối code được đặt tên, thực hiện một nhiệm vụ cụ thể và có thể **gọi lại nhiều lần**. Chia chương trình thành các hàm giúp code ngắn gọn, dễ đọc và dễ sửa.

## 1. Cấu trúc một hàm
```c snippet
kiểu_trả_về tên_hàm(danh_sách_tham_số) {
    // thân hàm
    return giá_trị;
}
```
- **Kiểu trả về**: kiểu của giá trị hàm trả về, dùng `void` nếu không trả về gì.
- **Tham số**: dữ liệu đầu vào của hàm, có thể không có.
- `return`: kết thúc hàm và trả giá trị về nơi gọi.

## 2. Ví dụ
```c
#include <stdio.h>

int tong(int a, int b) {
    return a + b;
}

int max3(int a, int b, int c) {
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}

void inGach(int n) {
    for (int i = 0; i < n; i++) printf("-");
    printf("\n");
}

int main() {
    printf("%d\n", tong(3, 4));
    printf("%d\n", max3(5, 12, 8));
    inGach(10);
    int x = tong(tong(1, 2), 10);
    printf("%d\n", x);
    return 0;
}
```
```output
7
12
----------
13
```

## 3. Hàm trả về kiểu logic
Hàm kiểm tra thường trả về `1` (đúng) hoặc `0` (sai). Bạn cũng có thể dùng kiểu `bool` từ thư viện `stdbool.h`.
```c
#include <stdio.h>
#include <stdbool.h>

bool laSoChan(int n) {
    return n % 2 == 0;
}

int main() {
    for (int i = 1; i <= 6; i++) {
        if (laSoChan(i)) printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```
```output
2 4 6
```

## 4. Truyền tham trị
Mặc định, C truyền **bản sao** giá trị vào hàm. Thay đổi tham số bên trong hàm **không** ảnh hưởng tới biến bên ngoài:
```c
#include <stdio.h>

void tang(int x) {
    x++;
    printf("Trong ham: %d\n", x);
}

int main() {
    int a = 5;
    tang(a);
    printf("Ngoai ham: %d\n", a);
    return 0;
}
```
```output
Trong ham: 6
Ngoai ham: 5
```
Muốn hàm thay đổi được biến bên ngoài, ta phải truyền **địa chỉ** bằng [con trỏ](c-con-tro.html).

:::tip Một hàm, một nhiệm vụ
Mỗi hàm nên làm đúng một việc và có tên mô tả việc đó (`tinhTong`, `kiemTraNguyenTo`…). Hàm dài quá 30-40 dòng thường nên tách nhỏ.
:::

## 5. Bài tập
:::exercise Bài 1: Viết hàm `long long giaiThua(int n)` và dùng nó để tính tổ hợp C(n, k) = n! / (k! (n-k)!).
:::solution
```c
#include <stdio.h>

long long giaiThua(int n) {
    long long gt = 1;
    for (int i = 2; i <= n; i++) gt *= i;
    return gt;
}

int main() {
    int n = 6, k = 2;
    printf("%lld\n", giaiThua(n) / (giaiThua(k) * giaiThua(n - k)));
    return 0;
}
```
```output
15
```
:::
:::
