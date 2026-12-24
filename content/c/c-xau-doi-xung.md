---
title: Xâu đối xứng
---
**Xâu đối xứng** (palindrome) là xâu đọc xuôi hay đọc ngược đều giống nhau, ví dụ `"level"`, `"abba"`, `"racecar"`.

## 1. Kiểm tra bằng hai con trỏ
So sánh ký tự đầu với ký tự cuối, rồi dịch dần vào giữa:
```c
#include <stdio.h>
#include <string.h>

int doiXung(const char *s) {
    int l = 0, r = strlen(s) - 1;
    while (l < r) {
        if (s[l] != s[r]) return 0;
        l++;
        r--;
    }
    return 1;
}

int main() {
    char *a[] = {"level", "abba", "hello", "x", "abca"};
    for (int i = 0; i < 5; i++)
        printf("%s: %s\n", a[i], doiXung(a[i]) ? "YES" : "NO");
    return 0;
}
```
```output
level: YES
abba: YES
hello: NO
x: YES
abca: NO
```

## 2. Bỏ qua dấu cách và hoa thường
Câu như `"Never odd or even"` vẫn được coi là đối xứng nếu bỏ dấu cách và không phân biệt hoa thường:
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int doiXungCau(const char *s) {
    int l = 0, r = strlen(s) - 1;
    while (l < r) {
        if (!isalnum((unsigned char)s[l])) { l++; continue; }
        if (!isalnum((unsigned char)s[r])) { r--; continue; }
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return 0;
        l++;
        r--;
    }
    return 1;
}

int main() {
    printf("%d\n", doiXungCau("Never odd or even"));
    printf("%d\n", doiXungCau("A man, a plan, a canal: Panama"));
    printf("%d\n", doiXungCau("Hello world"));
    return 0;
}
```
```output
1
1
0
```

## 3. Xâu con đối xứng dài nhất
Với mỗi vị trí, coi nó là **tâm** và mở rộng sang hai bên chừng nào hai đầu còn bằng nhau. Cần xét cả tâm lẻ (một ký tự) và tâm chẵn (giữa hai ký tự):
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "abacdcabba";
    int n = strlen(s), batDau = 0, dai = 1;
    for (int c = 0; c < n; c++) {
        for (int k = 0; k < 2; k++) {        // k = 0: tâm lẻ, k = 1: tâm chẵn
            int l = c, r = c + k;
            while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
            if (r - l - 1 > dai) { dai = r - l - 1; batDau = l + 1; }
        }
    }
    printf("%.*s (do dai %d)\n", dai, s + batDau, dai);
    return 0;
}
```
```output
bacdcab (do dai 7)
```
:::tip `%.*s`
Đặc tả `%.*s` in đúng `dai` ký tự bắt đầu từ `s + batDau`, không cần tạo chuỗi con.
:::

## 4. Bài tập
:::exercise Bài 1: Đếm số từ đối xứng trong một câu.
:::solution
```c
#include <stdio.h>
#include <string.h>

int doiXung(const char *s) {
    int l = 0, r = strlen(s) - 1;
    while (l < r) if (s[l++] != s[r--]) return 0;
    return 1;
}

int main() {
    char s[] = "anna di xe level o noon";
    int dem = 0;
    for (char *p = strtok(s, " "); p; p = strtok(NULL, " ")) dem += doiXung(p);
    printf("%d\n", dem);
    return 0;
}
```
```output
4
```
:::
:::
