---
title: Hello World - Chương trình C đầu tiên
---
Theo truyền thống, chương trình đầu tiên khi học một ngôn ngữ là in ra dòng chữ "Hello World". Cùng viết và hiểu nó từng dòng một.

## 1. Chương trình Hello World
```c
#include <stdio.h>

int main() {
    printf("Hello World!");
    return 0;
}
```
```output
Hello World!
```

## 2. Giải thích từng dòng
- `#include <stdio.h>`: nạp thư viện **st**andar**d** **i**nput **o**utput, chứa hàm `printf` và `scanf`.
- `int main()`: hàm chính. Mọi chương trình C đều bắt đầu chạy từ hàm `main`.
- `{ ... }`: cặp ngoặc nhọn bao lấy thân hàm.
- `printf("Hello World!");`: in chuỗi trong dấu nháy kép ra màn hình.
- `return 0;`: kết thúc `main` và báo cho hệ điều hành biết chương trình chạy thành công.

:::warn Lỗi hay gặp của người mới
- Quên dấu `;` ở cuối câu lệnh.
- Viết `Printf` thay vì `printf`: C **phân biệt chữ hoa, chữ thường**.
- Dùng dấu nháy đơn `'Hello'` thay vì nháy kép `"Hello"`.
:::

## 3. Xuống dòng với `\n`
`printf` không tự xuống dòng. Muốn xuống dòng, ta dùng ký tự đặc biệt `\n`:
```c
#include <stdio.h>

int main() {
    printf("Xin chao!\n");
    printf("Toi dang hoc C.\n");
    printf("Dong 3\nDong 4\n");
    return 0;
}
```
```output
Xin chao!
Toi dang hoc C.
Dong 3
Dong 4
```
Một số ký tự đặc biệt khác: `\t` (tab), `\\` (dấu `\`), `\"` (dấu nháy kép).

## 4. Biên dịch và chạy
Code C phải được **biên dịch** thành file chạy được. Trong IDE như Code::Blocks bạn chỉ cần nhấn [[F9]] (Build and run). Trong terminal:
```bash
gcc hello.c -o hello
./hello
```

## 5. Bài tập
:::exercise Bài 1: In ra tên, tuổi và trường của bạn, mỗi thông tin trên một dòng.
:::solution
```c
#include <stdio.h>

int main() {
    printf("Ten: Nguyen Van An\n");
    printf("Tuoi: 18\n");
    printf("Truong: THPT ABC\n");
    return 0;
}
```
```output
Ten: Nguyen Van An
Tuoi: 18
Truong: THPT ABC
```
:::
:::
:::exercise Bài 2: In ra đúng dòng chữ sau (có cả dấu nháy kép): Toi noi "Hello"
:::solution
```c
#include <stdio.h>

int main() {
    printf("Toi noi \"Hello\"\n");
    return 0;
}
```
```output
Toi noi "Hello"
```
:::
:::
