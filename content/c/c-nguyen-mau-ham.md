---
title: Khai báo nguyên mẫu hàm
---
Trong C, một hàm phải được **khai báo trước khi gọi**. Nếu muốn viết hàm `main` ở trên và các hàm khác ở dưới, ta dùng **nguyên mẫu hàm** (function prototype).

## 1. Vấn đề
```c snippet
#include <stdio.h>

int main() {
    printf("%d\n", binhPhuong(5));   // lỗi/cảnh báo: binhPhuong chưa được khai báo
    return 0;
}

int binhPhuong(int x) {
    return x * x;
}
```
Trình biên dịch đọc code từ trên xuống, khi gặp `binhPhuong` trong `main` nó chưa biết hàm này là gì.

## 2. Khai báo nguyên mẫu
Nguyên mẫu là dòng đầu của hàm, kết thúc bằng dấu `;`, đặt trước `main`:
```c
#include <stdio.h>

int binhPhuong(int x);          // nguyên mẫu
double trungBinh(int a, int b);  // nguyên mẫu
void chao(void);                  // hàm không có tham số

int main() {
    chao();
    printf("%d\n", binhPhuong(5));
    printf("%.1f\n", trungBinh(4, 7));
    return 0;
}

int binhPhuong(int x) {
    return x * x;
}

double trungBinh(int a, int b) {
    return (a + b) / 2.0;
}

void chao(void) {
    printf("Xin chao!\n");
}
```
```output
Xin chao!
25
5.5
```
:::note
Trong nguyên mẫu có thể bỏ tên tham số, chỉ cần kiểu: `double trungBinh(int, int);`. Tuy vậy, giữ tên tham số giúp người đọc hiểu ý nghĩa.
:::

## 3. Lợi ích
- `main` nằm ở đầu file, người đọc thấy ngay luồng chính của chương trình.
- Các hàm có thể gọi lẫn nhau theo bất kỳ thứ tự nào.
- Là nền tảng của **file header** (`.h`): các nguyên mẫu được đặt vào file `.h`, phần định nghĩa nằm ở file `.c`. Chính `stdio.h` cũng chứa nguyên mẫu của `printf`, `scanf`.

:::warn Nguyên mẫu phải khớp định nghĩa
Kiểu trả về, số lượng và kiểu tham số trong nguyên mẫu phải trùng với phần định nghĩa hàm, nếu không sẽ gây lỗi biên dịch.
:::
