---
title: "Sinh số ngẫu nhiên: rand() và srand()"
---
Số ngẫu nhiên được dùng trong game, mô phỏng, tạo dữ liệu thử nghiệm… C cung cấp hàm `rand()` và `srand()` trong `stdlib.h`.

## 1. Hàm rand
`rand()` trả về một số nguyên "ngẫu nhiên" trong khoảng từ 0 đến `RAND_MAX` (ít nhất là 32767):
```c norun
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 0; i < 5; i++) printf("%d ", rand());
    printf("\n");
    return 0;
}
```
```output sample
1804289383 846930886 1681692777 1714636915 1957747793
```
:::note Số giả ngẫu nhiên
`rand()` thực chất sinh dãy số theo một công thức toán học từ một giá trị khởi đầu (**seed**). Nếu không đặt seed, mỗi lần chạy chương trình sẽ ra **cùng một dãy số**.
:::

## 2. Hàm srand và time
`srand(seed)` đặt giá trị khởi đầu. Dùng thời gian hiện tại `time(NULL)` (trong `time.h`) làm seed để mỗi lần chạy ra dãy khác nhau:
```c norun
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(NULL));          // chỉ gọi MỘT lần ở đầu chương trình
    for (int i = 0; i < 5; i++) printf("%d ", rand() % 100);
    printf("\n");
    return 0;
}
```
```output sample
42 7 93 15 68
```
:::warn Không gọi srand trong vòng lặp
`time(NULL)` chỉ thay đổi mỗi giây. Gọi `srand(time(NULL))` trong vòng lặp sẽ đặt lại cùng một seed, khiến các số sinh ra giống hệt nhau.
:::

## 3. Số ngẫu nhiên trong khoảng [a, b]
| Muốn | Công thức |
|---|---|
| Số nguyên trong [0, n - 1] | `rand() % n` |
| Số nguyên trong [a, b] | `a + rand() % (b - a + 1)` |
| Số thực trong [0, 1] | `(double)rand() / RAND_MAX` |
| Số thực trong [a, b] | `a + (b - a) * (double)rand() / RAND_MAX` |

```c norun
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(NULL));
    int xucXac = 1 + rand() % 6;
    int diem = 50 + rand() % 51;              // [50, 100]
    double x = 2.0 * rand() / RAND_MAX;       // [0, 2]
    printf("Xuc xac: %d\n", xucXac);
    printf("Diem: %d\n", diem);
    printf("x = %.3f\n", x);
    return 0;
}
```
```output sample
Xuc xac: 4
Diem: 87
x = 1.254
```

## 4. Ví dụ: trò chơi đoán số
```c norun
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(NULL));
    int bi_mat = 1 + rand() % 100, doan, luot = 0;
    printf("Toi da nghi mot so tu 1 den 100.\n");
    do {
        printf("Ban doan: ");
        scanf("%d", &doan);
        luot++;
        if (doan < bi_mat) printf("Lon hon!\n");
        else if (doan > bi_mat) printf("Nho hon!\n");
    } while (doan != bi_mat);
    printf("Chinh xac! Ban doan dung sau %d lan.\n", luot);
    return 0;
}
```
```output sample
Toi da nghi mot so tu 1 den 100.
Ban doan: 50
Lon hon!
Ban doan: 75
Nho hon!
Ban doan: 63
Chinh xac! Ban doan dung sau 3 lan.
```
:::tip Chiến thuật tốt nhất
Luôn đoán số ở giữa khoảng còn lại, chính là ý tưởng [tìm kiếm nhị phân](c-tim-kiem-nhi-phan.html). Cách này đảm bảo đoán đúng trong tối đa 7 lần.
:::

## 5. Bài tập
:::exercise Bài 1: Sinh mảng 10 số ngẫu nhiên trong [1, 50], in mảng và giá trị lớn nhất.
:::solution
```c norun
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(NULL));
    int a[10], mx = 0;
    for (int i = 0; i < 10; i++) {
        a[i] = 1 + rand() % 50;
        printf("%d ", a[i]);
        if (a[i] > mx) mx = a[i];
    }
    printf("\nMax = %d\n", mx);
    return 0;
}
```
:::
:::
