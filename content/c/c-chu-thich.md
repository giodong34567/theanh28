---
title: Chú thích - Comment
---
Chú thích (comment) là những ghi chú trong code dành cho **người đọc**. Trình biên dịch bỏ qua hoàn toàn chú thích, nên chúng không ảnh hưởng tới chương trình.

## 1. Vì sao cần chú thích?
- Giải thích **ý tưởng** hoặc **lý do** của một đoạn code khó.
- Mô tả các bước của thuật toán.
- Ghi thông tin về file: tác giả, ngày viết, mục đích.
- Tạm "tắt" một dòng code khi gỡ lỗi mà không cần xóa nó.

## 2. Chú thích một dòng `//`
Mọi thứ từ `//` đến hết dòng là chú thích:
```c
#include <stdio.h>

int main() {
    // In ra lời chào
    printf("Xin chao\n");
    int x = 10;       // chú thích đặt cuối dòng
    // printf("%d", x);  dòng này đã bị tắt
    return 0;
}
```
```output
Xin chao
```
:::tip Phím tắt
Trong hầu hết IDE, bôi đen nhiều dòng rồi nhấn [[Ctrl]] + [[/]] để bật hoặc tắt chú thích cho cả khối.
:::

## 3. Chú thích nhiều dòng `/* ... */`
Mọi thứ nằm giữa `/*` và `*/` là chú thích, có thể kéo dài nhiều dòng:
```c
/*
   Chương trình tính diện tích hình chữ nhật
   Tác giả: TheAnh28
*/
#include <stdio.h>

int main() {
    int dai = 5, rong = 3;
    /* diện tích = dài x rộng */
    printf("Dien tich = %d\n", dai * rong);
    return 0;
}
```
```output
Dien tich = 15
```
:::warn Không lồng chú thích nhiều dòng
`/* a /* b */ c */` gây lỗi, vì `*/` đầu tiên đã kết thúc chú thích, phần `c */` còn lại bị coi là code.
:::

## 4. Chú thích thế nào cho tốt?
- Giải thích **tại sao**, không lặp lại **cái gì** mà code đã thể hiện rõ. Ví dụ `i++; // tăng i lên 1` là chú thích thừa.
- Nhớ cập nhật chú thích khi sửa code, chú thích sai còn tệ hơn không có.
- Đặt tên biến, tên hàm rõ nghĩa sẽ giảm bớt nhu cầu chú thích.

## 5. Bài tập
:::exercise Bài 1: Chương trình sau in ra gì?
```c
#include <stdio.h>

int main() {
    printf("1");  // printf("2");
    /* printf("3"); */
    printf("4");
    return 0;
}
```
```output
14
```
:::
