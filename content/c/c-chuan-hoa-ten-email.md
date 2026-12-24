---
title: Chuẩn hóa tên và email
---
Bài tập tổng hợp về xâu rất hay gặp: **chuẩn hóa họ tên** (bỏ dấu cách thừa, viết hoa chữ cái đầu) và **tạo email** từ họ tên.

## 1. Chuẩn hóa họ tên
Yêu cầu: `"  nGUYen   vAN   an "` → `"Nguyen Van An"`.

Ý tưởng: tách các từ bằng `strtok`, mỗi từ viết hoa chữ đầu và viết thường phần còn lại, rồi ghép lại với đúng một dấu cách.
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

void chuanHoaTu(char *w) {
    w[0] = toupper((unsigned char)w[0]);
    for (int i = 1; w[i]; i++) w[i] = tolower((unsigned char)w[i]);
}

int main() {
    char s[200], kq[200] = "";
    fgets(s, sizeof(s), stdin);
    for (char *p = strtok(s, " \t\n"); p; p = strtok(NULL, " \t\n")) {
        chuanHoaTu(p);
        if (kq[0] != '\0') strcat(kq, " ");
        strcat(kq, p);
    }
    printf("[%s]\n", kq);
    return 0;
}
```
```input
  nGUYen   vAN   an 
```
```output
[Nguyen Van An]
```

## 2. Tạo email từ họ tên
Quy tắc thường gặp: tên + chữ cái đầu của họ và tên đệm + `@codeviet.vn`, viết thường. Ví dụ `"Nguyen Van An"` → `annv@codeviet.vn`.
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[200], tu[20][50];
    int n = 0;
    fgets(s, sizeof(s), stdin);
    for (char *p = strtok(s, " \t\n"); p; p = strtok(NULL, " \t\n")) {
        for (int i = 0; p[i]; i++) p[i] = tolower((unsigned char)p[i]);
        strcpy(tu[n++], p);
    }
    char email[200];
    strcpy(email, tu[n - 1]);                 // tên
    int len = strlen(email);
    for (int i = 0; i < n - 1; i++) email[len++] = tu[i][0];   // chữ đầu họ, đệm
    email[len] = '\0';
    strcat(email, "@codeviet.vn");
    printf("%s\n", email);
    return 0;
}
```
```input
TRAN thi   MAI anh
```
```output
anhttm@codeviet.vn
```

## 3. Chuẩn hóa dạng "TÊN, Họ Đệm"
Một biến thể khác: in tên viết hoa toàn bộ lên đầu, theo sau là dấu phẩy và họ đệm.
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[] = "le   hoang  nam";
    char tu[20][50];
    int n = 0;
    for (char *p = strtok(s, " "); p; p = strtok(NULL, " ")) strcpy(tu[n++], p);
    for (int i = 0; tu[n - 1][i]; i++) tu[n - 1][i] = toupper((unsigned char)tu[n - 1][i]);
    printf("%s,", tu[n - 1]);
    for (int i = 0; i < n - 1; i++) {
        tu[i][0] = toupper((unsigned char)tu[i][0]);
        printf(" %s", tu[i]);
    }
    printf("\n");
    return 0;
}
```
```output
NAM, Le Hoang
```

:::tip Chia nhỏ bài toán
Các bài chuẩn hóa đều theo một khuôn: **tách từ** → **xử lý từng từ** → **ghép lại**. Hãy viết mỗi bước thành một hàm riêng.
:::

## 4. Bài tập
:::exercise Bài 1: Chuẩn hóa một câu: bỏ dấu cách thừa, viết hoa chữ cái đầu câu, phần còn lại viết thường.
:::solution
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[] = "   hOM nay   TROI   dep  ";
    char kq[200] = "";
    for (char *p = strtok(s, " "); p; p = strtok(NULL, " ")) {
        if (kq[0]) strcat(kq, " ");
        strcat(kq, p);
    }
    for (int i = 0; kq[i]; i++) kq[i] = tolower((unsigned char)kq[i]);
    kq[0] = toupper((unsigned char)kq[0]);
    printf("%s\n", kq);
    return 0;
}
```
```output
Hom nay troi dep
```
:::
:::
