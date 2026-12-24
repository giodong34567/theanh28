---
title: Vòng lặp While
---
`while` lặp **chừng nào** điều kiện còn đúng. Nó thường được dùng khi **không biết trước** số lần lặp.

## 1. Cú pháp
```c snippet
while (điều_kiện) {
    // thân vòng lặp
}
```
Điều kiện được kiểm tra **trước** mỗi lần lặp. Nếu ngay từ đầu điều kiện đã sai, thân vòng lặp không chạy lần nào.

## 2. Ví dụ: đếm chữ số
```c
#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    int dem = 0, tong = 0;
    while (n > 0) {
        tong += n % 10;   // lấy chữ số cuối
        n /= 10;          // bỏ chữ số cuối
        dem++;
    }
    printf("So chu so: %d\n", dem);
    printf("Tong chu so: %d\n", tong);
    return 0;
}
```
```input
2026
```
```output
So chu so: 4
Tong chu so: 10
```
:::note Trường hợp n = 0
Với n = 0, vòng lặp không chạy và kết quả đếm là 0, trong khi số 0 có 1 chữ số. Hãy xử lý riêng trường hợp này khi cần.
:::

## 3. Ví dụ: đảo ngược số
```c
#include <stdio.h>

int main() {
    int n = 12345, dao = 0;
    while (n != 0) {
        dao = dao * 10 + n % 10;
        n /= 10;
    }
    printf("%d\n", dao);
    return 0;
}
```
```output
54321
```

## 4. Đọc dữ liệu đến hết
`scanf` trả về số giá trị đọc thành công. Khi hết dữ liệu, nó trả về `EOF`. Ta dùng điều này để đọc khi không biết có bao nhiêu số:
```c
#include <stdio.h>

int main() {
    int x, tong = 0;
    while (scanf("%d", &x) == 1) {
        tong += x;
    }
    printf("Tong = %d\n", tong);
    return 0;
}
```
```input
5 10 15 20
```
```output
Tong = 50
```

:::warn Vòng lặp vô hạn
Nếu quên cập nhật biến trong điều kiện (ví dụ quên `n /= 10`), điều kiện luôn đúng và chương trình chạy mãi không dừng.
:::

## 5. Bài tập
:::exercise Bài 1: Tìm số nhỏ nhất k sao cho 1 + 2 + ... + k > 1000.
:::solution
```c
#include <stdio.h>

int main() {
    int k = 0, tong = 0;
    while (tong <= 1000) {
        k++;
        tong += k;
    }
    printf("k = %d\n", k);
    return 0;
}
```
```output
k = 45
```
:::
:::
