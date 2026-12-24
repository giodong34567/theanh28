---
title: Bài tập If Else
---
10 bài tập cơ bản để luyện câu lệnh `if`, `else` và `else if`. Mỗi bài đều có **ví dụ**, **gợi ý** và **lời giải**.

Mẹo: trước khi viết code, hãy nói thành lời "**nếu** ... **thì** in ..., **ngược lại** in ...". Câu nói đó chính là câu lệnh `if - else` bạn cần viết. Sau khi làm xong, chạy thử với nhiều số khác nhau để chắc chắn chương trình đúng ở mọi trường hợp.

## Bài tập
:::exercise Bài 1: Đủ tuổi chưa?
Nhập tuổi. Nếu tuổi từ 18 trở lên thì in `Du tuoi`, ngược lại in `Chua du tuoi`.
```input
20
```
```output
Du tuoi
```
:::solution Gợi ý
"Từ 18 trở lên" nghĩa là `tuoi >= 18`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int tuoi;
    scanf("%d", &tuoi);
    if (tuoi >= 18) {
        printf("Du tuoi\n");
    } else {
        printf("Chua du tuoi\n");
    }
    return 0;
}
```
```test
15
---
Chua du tuoi
```
```test
18
---
Du tuoi
```
:::
:::

:::exercise Bài 2: Chẵn hay lẻ
Nhập số nguyên n. In `n la so chan` hoặc `n la so le` (thay n bằng số đã nhập).
```input
7
```
```output
7 la so le
```
:::solution Gợi ý
Số chẵn là số chia hết cho 2, tức là số dư khi chia cho 2 bằng 0: `n % 2 == 0`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("%d la so chan\n", n);
    } else {
        printf("%d la so le\n", n);
    }
    return 0;
}
```
```test
10
---
10 la so chan
```
:::
:::

:::exercise Bài 3: Đậu hay trượt
Nhập điểm thi (số thực). Nếu điểm từ 5 trở lên in `Dau`, ngược lại in `Truot`.
```input
4.5
```
```output
Truot
```
:::solution Gợi ý
Điểm là số thực nên dùng `double` và nhập bằng `%lf`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    double diem;
    scanf("%lf", &diem);
    if (diem >= 5) {
        printf("Dau\n");
    } else {
        printf("Truot\n");
    }
    return 0;
}
```
```test
5
---
Dau
```
:::
:::

:::exercise Bài 4: Số lớn hơn
Nhập hai số nguyên a và b. In ra số lớn hơn. Nếu hai số bằng nhau thì in `Hai so bang nhau`.
```input
8 13
```
```output
13
```
:::solution Gợi ý
Có 3 trường hợp: a lớn hơn, b lớn hơn, hoặc bằng nhau. Dùng `if`, `else if`, `else`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    if (a > b) {
        printf("%d\n", a);
    } else if (b > a) {
        printf("%d\n", b);
    } else {
        printf("Hai so bang nhau\n");
    }
    return 0;
}
```
```test
9 2
---
9
```
```test
4 4
---
Hai so bang nhau
```
:::
:::

:::exercise Bài 5: Dương, âm hay bằng 0
Nhập số nguyên n. In `So duong`, `So am` hoặc `So 0`.
```input
-6
```
```output
So am
```
:::solution Gợi ý
Ba trường hợp: `n > 0`, `n < 0`, và trường hợp còn lại là `n == 0`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n > 0) {
        printf("So duong\n");
    } else if (n < 0) {
        printf("So am\n");
    } else {
        printf("So 0\n");
    }
    return 0;
}
```
```test
3
---
So duong
```
```test
0
---
So 0
```
:::
:::

:::exercise Bài 6: Chia hết cho 5
Nhập số nguyên n. Kiểm tra n có chia hết cho 5 hay không, in `YES` hoặc `NO`.
```input
35
```
```output
YES
```
:::solution Gợi ý
n chia hết cho 5 khi số dư `n % 5` bằng 0.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n % 5 == 0) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
```
```test
12
---
NO
```
:::
:::

:::exercise Bài 7: Trị tuyệt đối
Nhập số nguyên n. In ra trị tuyệt đối của n (nếu n âm thì bỏ dấu trừ). Không dùng hàm có sẵn, hãy dùng `if`.
```input
-9
```
```output
9
```
:::solution Gợi ý
Nếu n nhỏ hơn 0 thì đổi dấu: `n = -n;`. Sau đó in n. Ở bài này chỉ cần `if`, không cần `else`.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n < 0) {
        n = -n;
    }
    printf("%d\n", n);
    return 0;
}
```
```test
4
---
4
```
:::
:::

:::exercise Bài 8: Thời tiết
Nhập nhiệt độ (số nguyên). Nếu dưới 20 độ in `Lanh`, từ 20 đến 30 độ in `Mat me`, trên 30 độ in `Nong`.
```input
25
```
```output
Mat me
```
:::solution Gợi ý
Kiểm tra lần lượt: `if (t < 20)` → Lạnh, `else if (t <= 30)` → Mát mẻ, `else` → Nóng. Khi đã vào `else if` thì chắc chắn t ≥ 20 rồi, không cần viết lại.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    int t;
    scanf("%d", &t);
    if (t < 20) {
        printf("Lanh\n");
    } else if (t <= 30) {
        printf("Mat me\n");
    } else {
        printf("Nong\n");
    }
    return 0;
}
```
```test
12
---
Lanh
```
```test
30
---
Mat me
```
```test
36
---
Nong
```
:::
:::

:::exercise Bài 9: Có phải chữ số không?
Nhập một ký tự. Nếu là chữ số (từ `0` đến `9`) in `Chu so`, ngược lại in `Khong phai chu so`.
```input
7
```
```output
Chu so
```
:::solution Gợi ý
Ký tự là chữ số khi nó nằm trong khoảng từ `'0'` đến `'9'`: `c >= '0' && c <= '9'`. Nhớ dùng dấu nháy đơn.
:::
:::solution Xem lời giải
```c
#include <stdio.h>

int main() {
    char c;
    scanf("%c", &c);
    if (c >= '0' && c <= '9') {
        printf("Chu so\n");
    } else {
        printf("Khong phai chu so\n");
    }
    return 0;
}
```
```test
x
---
Khong phai chu so
```
:::
:::

:::exercise Bài 10: Xếp loại học lực
Nhập điểm trung bình (số thực). Xếp loại theo bảng:

| Điểm | Xếp loại |
|---|---|
| Từ 8 trở lên | Gioi |
| Từ 6.5 đến dưới 8 | Kha |
| Từ 5 đến dưới 6.5 | Trung binh |
| Dưới 5 | Yeu |

```input
7
```
```output
Kha
```
:::solution Gợi ý
Kiểm tra từ điểm **cao xuống thấp**: `if (diem >= 8)`, rồi `else if (diem >= 6.5)`, rồi `else if (diem >= 5)`, cuối cùng là `else`.
:::
:::solution Xem lời giải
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
```test
9.5
---
Gioi
```
```test
5.5
---
Trung binh
```
```test
3
---
Yeu
```
:::
:::
