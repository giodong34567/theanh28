---
title: malloc(), calloc(), free() và realloc()
---
Mảng thông thường có kích thước cố định lúc viết code. **Cấp phát động** cho phép xin bộ nhớ với kích thước tùy ý **lúc chương trình đang chạy**. Các hàm này nằm trong `stdlib.h`.

## 1. malloc
`malloc(số_byte)` cấp phát một vùng nhớ và trả về con trỏ tới vùng đó (giá trị ban đầu là rác). Nếu thất bại, nó trả về `NULL`.
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int *a = (int *)malloc(n * sizeof(int));
    if (a == NULL) {
        printf("Khong du bo nho\n");
        return 1;
    }
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int tong = 0;
    for (int i = 0; i < n; i++) tong += a[i];
    printf("Tong = %d\n", tong);
    free(a);
    return 0;
}
```
```input
5
1 2 3 4 5
```
```output
Tong = 15
```

## 2. calloc
`calloc(số_phần_tử, kích_thước_mỗi_phần_tử)` giống `malloc` nhưng **khởi tạo tất cả bằng 0**:
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *a = (int *)calloc(5, sizeof(int));
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
```
```output
0 0 0 0 0
```

## 3. realloc
`realloc(con_trỏ_cũ, kích_thước_mới)` thay đổi kích thước vùng nhớ, **giữ nguyên** dữ liệu cũ:
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 3;
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) a[i] = i + 1;

    n = 6;
    int *tmp = realloc(a, n * sizeof(int));
    if (tmp == NULL) { free(a); return 1; }
    a = tmp;
    for (int i = 3; i < n; i++) a[i] = (i + 1) * 10;

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
```
```output
1 2 3 40 50 60
```
:::tip Dùng biến tạm với realloc
Nếu `realloc` thất bại nó trả về `NULL` nhưng vùng nhớ cũ vẫn còn. Viết `a = realloc(a, ...)` sẽ làm mất con trỏ tới vùng nhớ cũ, nên hãy dùng biến tạm như trên.
:::

## 4. free
`free(con_trỏ)` trả lại vùng nhớ đã cấp phát cho hệ thống.
:::warn Các lỗi bộ nhớ thường gặp
- **Rò rỉ bộ nhớ** (memory leak): cấp phát mà quên `free`.
- **Dùng sau khi free**: truy cập vùng nhớ đã giải phóng.
- **Free hai lần** cùng một con trỏ.

Mẹo: sau khi `free(p)`, gán `p = NULL;`.
:::

## 5. So sánh
| Hàm | Công dụng | Giá trị ban đầu |
|---|---|---|
| `malloc(size)` | Cấp phát `size` byte | Rác |
| `calloc(n, size)` | Cấp phát n phần tử | 0 |
| `realloc(p, size)` | Đổi kích thước vùng nhớ | Giữ dữ liệu cũ |
| `free(p)` | Giải phóng | |

## 6. Bài tập
:::exercise Bài 1: Đọc các số nguyên đến hết dữ liệu (không biết trước số lượng), lưu vào mảng động tự mở rộng gấp đôi khi đầy, rồi in ngược lại.
:::solution
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int cap = 2, n = 0, x;
    int *a = malloc(cap * sizeof(int));
    while (scanf("%d", &x) == 1) {
        if (n == cap) {
            cap *= 2;
            a = realloc(a, cap * sizeof(int));
        }
        a[n++] = x;
    }
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
```
```input
5 8 13 21 34
```
```output
34 21 13 8 5
```
:::
:::
