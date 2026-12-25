---
title: Hàm strstr()
---
`strstr(s, t)` tìm lần xuất hiện **đầu tiên** của chuỗi con t trong chuỗi s. Hàm trả về **con trỏ** tới vị trí tìm thấy, hoặc `NULL` nếu không có.

## 1. Ví dụ cơ bản
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "hoc lap trinh C tai TheAnh28";
    char *p = strstr(s, "trinh");
    if (p != NULL) {
        printf("Tim thay tai vi tri %ld\n", (long)(p - s));
        printf("Phan con lai: %s\n", p);
    }
    if (strstr(s, "Java") == NULL) printf("Khong co Java\n");
    return 0;
}
```
```output
Tim thay tai vi tri 8
Phan con lai: trinh C tai TheAnh28
Khong co Java
```
Lấy vị trí bằng cách trừ hai con trỏ: `p - s`.

## 2. Đếm số lần xuất hiện
Sau mỗi lần tìm thấy, tiếp tục tìm từ vị trí ngay sau đó:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "abababab";
    char t[] = "aba";
    int dem = 0;
    char *p = strstr(s, t);
    while (p != NULL) {
        dem++;
        p = strstr(p + 1, t);    // p + 1: cho phép chồng lấn
    }
    printf("%d\n", dem);
    return 0;
}
```
```output
3
```
:::tip Có chồng lấn hay không?
Dùng `p + 1` thì đếm cả các lần xuất hiện chồng lên nhau (kết quả 3). Nếu không cho chồng lấn, dùng `p + strlen(t)` (kết quả 2).
:::

## 3. Thay thế chuỗi con
Thay mọi lần xuất hiện của `cu` bằng `moi`:
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "toi thich C, C rat nhanh";
    char cu[] = "C", moi[] = "Python";
    char kq[200] = "";
    char *batDau = s, *p;
    while ((p = strstr(batDau, cu)) != NULL) {
        strncat(kq, batDau, p - batDau);   // phần trước chuỗi cũ
        strcat(kq, moi);
        batDau = p + strlen(cu);
    }
    strcat(kq, batDau);                    // phần còn lại
    printf("%s\n", kq);
    return 0;
}
```
```output
toi thich Python, Python rat nhanh
```

## 4. Các hàm tìm kiếm liên quan
| Hàm | Công dụng |
|---|---|
| `strchr(s, c)` | Tìm ký tự c đầu tiên |
| `strrchr(s, c)` | Tìm ký tự c cuối cùng |
| `strstr(s, t)` | Tìm chuỗi con t đầu tiên |
| `strcspn(s, tap)` | Độ dài đoạn đầu không chứa ký tự nào trong `tap` |

## 5. Bài tập
:::exercise Bài 1: Nhập một email, kiểm tra có đuôi `@gmail.com` hay không.
:::solution
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[100];
    scanf("%s", s);
    char duoi[] = "@gmail.com";
    int n = strlen(s), m = strlen(duoi);
    if (n > m && strcmp(s + n - m, duoi) == 0) printf("YES\n");
    else printf("NO\n");
    return 0;
}
```
```input
an.nguyen@gmail.com
```
```output
YES
```
Không dùng `strstr` vì email như `x@gmail.com.vn` cũng chứa `@gmail.com` nhưng không kết thúc bằng nó.
:::
:::
