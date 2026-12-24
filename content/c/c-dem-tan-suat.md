---
title: Đếm tần suất ký tự
---
Đếm mỗi ký tự xuất hiện bao nhiêu lần là ứng dụng trực tiếp của [mảng đánh dấu](c-mang-danh-dau.html): dùng **mã ASCII** của ký tự làm chỉ số mảng.

## 1. Đếm mọi ký tự
Bảng ASCII có 256 giá trị nên mảng đếm có 256 phần tử:
```c
#include <stdio.h>

int main() {
    char s[] = "hello world";
    int dem[256] = {0};
    for (int i = 0; s[i]; i++) dem[(unsigned char)s[i]]++;
    for (int c = 0; c < 256; c++) {
        if (dem[c] > 0 && c != ' ') printf("%c: %d\n", c, dem[c]);
    }
    return 0;
}
```
```output
d: 1
e: 1
h: 1
l: 3
o: 2
r: 1
w: 1
```
Kết quả được in theo thứ tự bảng chữ cái vì ta duyệt mảng đếm theo mã ASCII tăng dần.

## 2. In theo thứ tự xuất hiện
```c
#include <stdio.h>

int main() {
    char s[] = "programming";
    int dem[256] = {0};
    for (int i = 0; s[i]; i++) dem[(unsigned char)s[i]]++;
    for (int i = 0; s[i]; i++) {
        unsigned char c = s[i];
        if (dem[c] > 0) {
            printf("%c%d ", c, dem[c]);
            dem[c] = 0;            // đánh dấu đã in
        }
    }
    printf("\n");
    return 0;
}
```
```output
p1 r2 o1 g2 a1 m2 i1 n1
```

## 3. Chỉ đếm chữ cái, không phân biệt hoa thường
Dùng mảng 26 phần tử với chỉ số `c - 'a'`:
```c
#include <stdio.h>
#include <ctype.h>

int main() {
    char s[] = "Hello, Hi There!";
    int dem[26] = {0};
    for (int i = 0; s[i]; i++)
        if (isalpha((unsigned char)s[i])) dem[tolower((unsigned char)s[i]) - 'a']++;
    for (int k = 0; k < 26; k++)
        if (dem[k]) printf("%c:%d ", 'a' + k, dem[k]);
    printf("\n");
    return 0;
}
```
```output
e:3 h:3 i:1 l:2 o:1 r:1 t:1
```

## 4. Kiểm tra hai xâu là hoán vị (anagram)
Hai xâu là hoán vị của nhau nếu mỗi ký tự xuất hiện cùng số lần:
```c
#include <stdio.h>

int hoanVi(const char *a, const char *b) {
    int dem[256] = {0};
    for (int i = 0; a[i]; i++) dem[(unsigned char)a[i]]++;
    for (int i = 0; b[i]; i++) dem[(unsigned char)b[i]]--;
    for (int c = 0; c < 256; c++) if (dem[c] != 0) return 0;
    return 1;
}

int main() {
    printf("%d\n", hoanVi("listen", "silent"));
    printf("%d\n", hoanVi("abc", "abd"));
    return 0;
}
```
```output
1
0
```

## 5. Bài tập
:::exercise Bài 1: Tìm ký tự xuất hiện nhiều nhất trong xâu (chỉ gồm chữ thường). Nếu bằng nhau, chọn ký tự nhỏ hơn theo bảng chữ cái.
:::solution
```c
#include <stdio.h>

int main() {
    char s[] = "mississippi";
    int dem[26] = {0};
    for (int i = 0; s[i]; i++) dem[s[i] - 'a']++;
    int best = 0;
    for (int k = 1; k < 26; k++) if (dem[k] > dem[best]) best = k;
    printf("%c %d\n", 'a' + best, dem[best]);
    return 0;
}
```
```output
i 4
```
:::
:::
