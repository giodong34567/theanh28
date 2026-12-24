---
title: Đếm từ trong xâu
---
Đếm số từ trong một câu nghe đơn giản, nhưng cần xử lý cẩn thận các dấu cách thừa ở đầu, cuối và giữa câu.

## 1. Đếm theo điểm bắt đầu từ
Một **từ mới bắt đầu** khi ký tự hiện tại không phải khoảng trắng và ký tự trước nó là khoảng trắng (hoặc là đầu chuỗi):
```c
#include <stdio.h>
#include <ctype.h>

int demTu(const char *s) {
    int dem = 0;
    for (int i = 0; s[i]; i++) {
        if (!isspace((unsigned char)s[i]) && (i == 0 || isspace((unsigned char)s[i - 1])))
            dem++;
    }
    return dem;
}

int main() {
    printf("%d\n", demTu("hoc lap trinh C"));
    printf("%d\n", demTu("   nhieu    dau   cach   "));
    printf("%d\n", demTu(""));
    return 0;
}
```
```output
4
3
0
```

## 2. Đếm bằng strtok
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "  mot  hai ba   bon ";
    int dem = 0;
    for (char *p = strtok(s, " \t\n"); p; p = strtok(NULL, " \t\n")) dem++;
    printf("%d\n", dem);
    return 0;
}
```
```output
4
```

## 3. Đếm số lần xuất hiện của mỗi từ
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[] = "an ba an hai ba an";
    char tu[50][30];
    int dem[50], n = 0;
    for (char *p = strtok(s, " "); p; p = strtok(NULL, " ")) {
        int i;
        for (i = 0; i < n; i++)
            if (strcmp(tu[i], p) == 0) break;
        if (i == n) {              // từ mới
            strcpy(tu[n], p);
            dem[n] = 0;
            n++;
        }
        dem[i]++;
    }
    for (int i = 0; i < n; i++) printf("%s: %d\n", tu[i], dem[i]);
    return 0;
}
```
```output
an: 3
ba: 2
hai: 1
```

## 4. Bài tập
:::exercise Bài 1: Nhập một dòng, in ra từ xuất hiện nhiều nhất (nếu bằng nhau, lấy từ xuất hiện trước).
:::solution
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s[500], tu[100][50];
    int dem[100], n = 0;
    fgets(s, sizeof(s), stdin);
    for (char *p = strtok(s, " \n"); p; p = strtok(NULL, " \n")) {
        int i;
        for (i = 0; i < n; i++) if (strcmp(tu[i], p) == 0) break;
        if (i == n) { strcpy(tu[n], p); dem[n++] = 0; }
        dem[i]++;
    }
    int best = 0;
    for (int i = 1; i < n; i++) if (dem[i] > dem[best]) best = i;
    printf("%s %d\n", tu[best], dem[best]);
    return 0;
}
```
```input
c java c python java c
```
```output
c 3
```
:::
:::
