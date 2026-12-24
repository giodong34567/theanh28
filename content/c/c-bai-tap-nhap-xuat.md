---
title: Bài tập nhập xuất
---
10 bài tập cơ bản để luyện `printf` và `scanf`. Mỗi bài đều có **ví dụ**, **gợi ý** và **lời giải**.

Cách làm hiệu quả: đọc đề, tự viết code, chạy thử với ví dụ. Nếu bí thì mở **Gợi ý** trước, chỉ xem **Lời giải** sau khi đã tự làm xong hoặc đã cố gắng hết sức.

## Bài tập
:::exercise Bài 1: In lại số vừa nhập
Nhập một số nguyên n. In ra màn hình theo mẫu.
```input
5
```
```output
Ban vua nhap so 5
```
:::solution Gợi ý
Dùng `scanf("%d", &n);` để nhập, rồi `printf` với đặc tả `%d` để in n. Đừng quên dấu `&` trước tên biến khi `scanf`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    printf("Ban vua nhap so %d\n", n);
    return 0;
}
```
:::
:::

:::exercise Bài 2: Tổng hai số
Nhập hai số nguyên a và b. In ra tổng của chúng.
```input
3 4
```
```output
7
```
:::solution Gợi ý
Một lệnh `scanf` có thể đọc hai số: `scanf("%d %d", &a, &b);`. Sau đó in `a + b`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\n", a + b);
    return 0;
}
```
:::
:::

:::exercise Bài 3: Tổng, hiệu, tích
Nhập hai số nguyên a và b. In ra tổng, hiệu và tích, mỗi kết quả một dòng.
```input
10 3
```
```output
Tong = 13
Hieu = 7
Tich = 30
```
:::solution Gợi ý
Dùng ba lệnh `printf`, mỗi lệnh kết thúc bằng `\n` để xuống dòng.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("Tong = %d\n", a + b);
    printf("Hieu = %d\n", a - b);
    printf("Tich = %d\n", a * b);
    return 0;
}
```
:::
:::

:::exercise Bài 4: Hình vuông
Nhập độ dài cạnh hình vuông (số nguyên). In ra chu vi và diện tích.
```input
5
```
```output
Chu vi: 20
Dien tich: 25
```
:::solution Gợi ý
Chu vi hình vuông = cạnh × 4. Diện tích = cạnh × cạnh.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int a;
    scanf("%d", &a);
    printf("Chu vi: %d\n", a * 4);
    printf("Dien tich: %d\n", a * a);
    return 0;
}
```
:::
:::

:::exercise Bài 5: Diện tích hình chữ nhật
Nhập chiều dài và chiều rộng hình chữ nhật (có thể là số thực). In ra diện tích, lấy 2 chữ số sau dấu phẩy.
```input
4.5 2
```
```output
9.00
```
:::solution Gợi ý
Số thực dùng kiểu `double`. Khi nhập dùng `%lf`, khi in dùng `%.2f` để lấy 2 chữ số sau dấu phẩy.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    double dai, rong;
    scanf("%lf %lf", &dai, &rong);
    printf("%.2f\n", dai * rong);
    return 0;
}
```
:::
:::

:::exercise Bài 6: Bình phương và lập phương
Nhập số nguyên n. In ra bình phương (n × n) và lập phương (n × n × n) của n.
```input
3
```
```output
3 binh phuong = 9
3 lap phuong = 27
```
:::solution Gợi ý
Một lệnh `printf` có thể in nhiều giá trị: `printf("%d binh phuong = %d\n", n, n * n);`
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    printf("%d binh phuong = %d\n", n, n * n);
    printf("%d lap phuong = %d\n", n, n * n * n);
    return 0;
}
```
:::
:::

:::exercise Bài 7: Tính tuổi
Nhập năm sinh của bạn. In ra số tuổi của bạn vào năm 2026.
```input
2010
```
```output
Nam 2026 ban 16 tuoi
```
:::solution Gợi ý
Tuổi = 2026 - năm sinh.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int namSinh;
    scanf("%d", &namSinh);
    printf("Nam 2026 ban %d tuoi\n", 2026 - namSinh);
    return 0;
}
```
:::
:::

:::exercise Bài 8: Điểm trung bình
Nhập điểm 3 môn Toán, Văn, Anh (số thực). In ra điểm trung bình, lấy 1 chữ số sau dấu phẩy.
```input
8 7.5 9
```
```output
Diem trung binh: 8.2
```
:::solution Gợi ý
Điểm trung bình = (Toán + Văn + Anh) / 3. Nhớ đặt phép cộng trong dấu ngoặc, và in bằng `%.1f`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    double toan, van, anh;
    scanf("%lf %lf %lf", &toan, &van, &anh);
    printf("Diem trung binh: %.1f\n", (toan + van + anh) / 3);
    return 0;
}
```
:::warn Lỗi hay gặp
Viết `toan + van + anh / 3` (thiếu ngoặc) thì máy chỉ chia điểm Anh cho 3, vì phép chia được làm trước phép cộng.
:::
:::
:::

:::exercise Bài 9: Mã ASCII của ký tự
Nhập một ký tự. In ra ký tự đó và mã ASCII của nó.
```input
A
```
```output
Ky tu A co ma ASCII la 65
```
:::solution Gợi ý
Ký tự dùng kiểu `char` và đặc tả `%c`. In cùng một biến bằng `%d` sẽ ra mã số của ký tự đó.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    char c;
    scanf("%c", &c);
    printf("Ky tu %c co ma ASCII la %d\n", c, c);
    return 0;
}
```
```test
a
---
Ky tu a co ma ASCII la 97
```
:::
:::

:::exercise Bài 10: Đổi phút ra giờ
Nhập số phút (số nguyên). Đổi ra bao nhiêu giờ và bao nhiêu phút.
```input
135
```
```output
2 gio 15 phut
```
:::solution Gợi ý
Một giờ có 60 phút. Số giờ = số phút `/` 60 (chia lấy phần nguyên). Số phút còn lại = số phút `%` 60 (chia lấy dư).
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    printf("%d gio %d phut\n", n / 60, n % 60);
    return 0;
}
```
```test
45
---
0 gio 45 phut
```
:::
:::
