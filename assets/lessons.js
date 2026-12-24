// ===== CẤU TRÚC KHÓA HỌC =====
// Thêm bài mới: tạo file trong /lessons rồi khai báo ở đây.
// Thứ tự trong mảng = thứ tự "Bài trước / Bài tiếp".
window.SITE = {
  name: "CodeViet",
  tagline: "Học lập trình từ con số 0",
};

window.COURSES = [
  {
    id: "c",
    title: "Lập trình C",
    chapters: [
      {
        "title": "Làm quen với ngôn ngữ C",
        "lessons": [
          {
            "slug": "c-vi-sao-hoc-c",
            "title": "Vì sao nên học lập trình với ngôn ngữ C?"
          },
          {
            "slug": "c-tai-lieu-cach-hoc",
            "title": "Tài liệu và cách học lập trình C hiệu quả"
          },
          {
            "slug": "c-hello-world",
            "title": "Hello World - Chương trình C đầu tiên"
          }
        ]
      },
      {
        "title": "Kiểu dữ liệu - Toán tử - Nhập xuất",
        "lessons": [
          {
            "slug": "c-kieu-du-lieu",
            "title": "Kiểu dữ liệu - Data Types"
          },
          {
            "slug": "c-bien-tu-khoa",
            "title": "Biến và từ khóa"
          },
          {
            "slug": "c-chu-thich",
            "title": "Chú thích - Comment"
          },
          {
            "slug": "c-printf-scanf",
            "title": "Printf và Scanf - Nhập xuất dữ liệu"
          },
          {
            "slug": "c-ep-kieu",
            "title": "Ép kiểu dữ liệu"
          },
          {
            "slug": "c-toan-tu",
            "title": "Toán tử - Operator"
          },
          {
            "slug": "c-ham-toan-hoc",
            "title": "Các hàm toán học phổ biến"
          },
          {
            "slug": "c-define-typedef",
            "title": "Define và Typedef"
          },
          {
            "slug": "c-bai-tap-nhap-xuat",
            "title": "Bài tập nhập xuất"
          }
        ]
      },
      {
        "title": "Cấu trúc điều khiển",
        "lessons": [
          {
            "slug": "c-if-else",
            "title": "If Else"
          },
          {
            "slug": "c-if-else-if",
            "title": "If Else If"
          },
          {
            "slug": "c-bai-tap-if-else",
            "title": "Bài tập If Else"
          },
          {
            "slug": "c-switch-case",
            "title": "Switch Case"
          },
          {
            "slug": "c-goto",
            "title": "Câu lệnh Goto"
          },
          {
            "slug": "c-bang-ma-ascii",
            "title": "Bảng mã ASCII"
          }
        ]
      },
      {
        "title": "Vòng lặp",
        "lessons": [
          {
            "slug": "c-for",
            "title": "Vòng lặp For"
          },
          {
            "slug": "c-while",
            "title": "Vòng lặp While"
          },
          {
            "slug": "c-do-while",
            "title": "Vòng lặp Do-While"
          },
          {
            "slug": "c-break-continue",
            "title": "Break và Continue"
          }
        ]
      },
      {
        "title": "Hàm - Lý thuyết số",
        "lessons": [
          {
            "slug": "c-ham",
            "title": "Hàm"
          },
          {
            "slug": "c-nguyen-mau-ham",
            "title": "Khai báo nguyên mẫu hàm"
          },
          {
            "slug": "c-tong-uoc",
            "title": "Tính tổng ước số nguyên"
          },
          {
            "slug": "c-so-chinh-phuong",
            "title": "Số chính phương"
          },
          {
            "slug": "c-so-thuan-nghich",
            "title": "Số thuận nghịch"
          },
          {
            "slug": "c-so-nguyen-to",
            "title": "Số nguyên tố"
          },
          {
            "slug": "c-so-hoan-hao",
            "title": "Số hoàn hảo"
          },
          {
            "slug": "c-ucln-bcnn",
            "title": "Ước chung lớn nhất - Bội chung nhỏ nhất"
          },
          {
            "slug": "c-fibonacci",
            "title": "Số Fibonacci"
          },
          {
            "slug": "c-phan-tich-thua-so",
            "title": "Phân tích thừa số nguyên tố"
          }
        ]
      },
      {
        "title": "Đệ quy",
        "lessons": [
          {
            "slug": "c-de-quy",
            "title": "Hàm đệ quy"
          },
          {
            "slug": "c-bai-tap-de-quy",
            "title": "Bài tập đệ quy"
          },
          {
            "slug": "c-pham-vi-bien",
            "title": "Phạm vi của biến"
          }
        ]
      },
      {
        "title": "Mảng 1 chiều",
        "lessons": [
          {
            "slug": "c-mang-1-chieu",
            "title": "Mảng 1 chiều"
          },
          {
            "slug": "c-bai-tap-mang-p1",
            "title": "Bài tập mảng 1 chiều P1"
          },
          {
            "slug": "c-bai-tap-mang-p2",
            "title": "Bài tập mảng 1 chiều P2"
          },
          {
            "slug": "c-bai-tap-day-so",
            "title": "Bài tập về dãy số"
          },
          {
            "slug": "c-chen-xoa-phan-tu",
            "title": "Chèn và xóa phần tử"
          },
          {
            "slug": "c-mang-danh-dau",
            "title": "Mảng đánh dấu"
          }
        ]
      },
      {
        "title": "Con trỏ",
        "lessons": [
          {
            "slug": "c-con-tro",
            "title": "Lý thuyết con trỏ"
          },
          {
            "slug": "c-con-tro-cap-2",
            "title": "Con trỏ cấp 2"
          },
          {
            "slug": "c-con-tro-mang",
            "title": "Con trỏ và mảng 1 chiều"
          },
          {
            "slug": "c-cap-phat-dong",
            "title": "malloc(), calloc(), free() và realloc()"
          }
        ]
      },
      {
        "title": "Thuật toán sắp xếp và tìm kiếm",
        "lessons": [
          {
            "slug": "c-qsort",
            "title": "Hàm qsort()"
          },
          {
            "slug": "c-tim-kiem-tuyen-tinh",
            "title": "Tìm kiếm tuyến tính"
          },
          {
            "slug": "c-tim-kiem-nhi-phan",
            "title": "Tìm kiếm nhị phân"
          }
        ]
      },
      {
        "title": "Mảng 2 chiều",
        "lessons": [
          {
            "slug": "c-mang-2-chieu",
            "title": "Mảng 2 chiều"
          },
          {
            "slug": "c-bai-tap-mang-2-chieu",
            "title": "Các dạng bài tập mảng 2 chiều"
          },
          {
            "slug": "c-ma-tran",
            "title": "Ma trận và mảng 2 chiều"
          },
          {
            "slug": "c-cong-tru-nhan-ma-tran",
            "title": "Cộng, trừ, nhân 2 ma trận"
          },
          {
            "slug": "c-ma-tran-xoan-oc",
            "title": "Ma trận xoắn ốc"
          }
        ]
      },
      {
        "title": "Chuỗi ký tự",
        "lessons": [
          {
            "slug": "c-chuoi-ky-tu",
            "title": "Chuỗi (mảng) ký tự"
          },
          {
            "slug": "c-ham-kiem-tra-ky-tu",
            "title": "Các hàm kiểm tra loại ký tự"
          },
          {
            "slug": "c-strlen",
            "title": "Hàm strlen()"
          },
          {
            "slug": "c-strcmp",
            "title": "Hàm strcmp(), strncmp() và strcmpi()"
          },
          {
            "slug": "c-strcpy",
            "title": "Hàm strcpy() và strncpy()"
          },
          {
            "slug": "c-strcat",
            "title": "Hàm strcat() và strncat()"
          },
          {
            "slug": "c-strstr",
            "title": "Hàm strstr()"
          },
          {
            "slug": "c-strtok",
            "title": "Hàm strtok()"
          },
          {
            "slug": "c-atoi-atof",
            "title": "Hàm atoi(), atoll() và atof()"
          },
          {
            "slug": "c-strlwr-strupr",
            "title": "Hàm strlwr() và strupr()"
          },
          {
            "slug": "c-xau-doi-xung",
            "title": "Xâu đối xứng"
          },
          {
            "slug": "c-dem-tu",
            "title": "Đếm từ trong xâu"
          },
          {
            "slug": "c-dem-tan-suat",
            "title": "Đếm tần suất ký tự"
          },
          {
            "slug": "c-chuan-hoa-ten-email",
            "title": "Chuẩn hóa tên và email"
          }
        ]
      },
      {
        "title": "Struct - Cấu trúc",
        "lessons": [
          {
            "slug": "c-struct",
            "title": "Struct - Kiểu cấu trúc"
          },
          {
            "slug": "c-con-tro-struct",
            "title": "Con trỏ kiểu cấu trúc"
          },
          {
            "slug": "c-mang-struct",
            "title": "Mảng cấu trúc"
          },
          {
            "slug": "c-sap-xep-struct",
            "title": "Sắp xếp mảng cấu trúc"
          },
          {
            "slug": "c-tim-kiem-struct",
            "title": "Tìm kiếm với cấu trúc"
          },
          {
            "slug": "c-union",
            "title": "Union"
          }
        ]
      },
      {
        "title": "Đọc ghi file & số ngẫu nhiên",
        "lessons": [
          {
            "slug": "c-doc-ghi-file",
            "title": "Đọc ghi file text"
          },
          {
            "slug": "c-bai-tap-file",
            "title": "Bài tập đọc ghi file text"
          },
          {
            "slug": "c-rand-srand",
            "title": "Sinh số ngẫu nhiên: rand() và srand()"
          }
        ]
      }
    ],
  },
  {
    id: "cpp",
    title: "Lập trình C++",
    chapters: [
      {
        title: "Làm quen với C++",
        lessons: [
          { slug: "cpp-gioi-thieu", title: "Giới thiệu & chương trình đầu tiên" },
          { slug: "cpp-chu-thich", title: "Chú thích (comment) trong C++" },
        ],
      },
      {
        title: "Kiểu dữ liệu - Toán tử - Nhập xuất",
        lessons: [
          { slug: "cpp-bien-kieu-du-lieu", title: "Biến và kiểu dữ liệu" },
          { slug: "cpp-nhap-xuat", title: "Nhập xuất với cin / cout", draft: true },
          { slug: "cpp-toan-tu", title: "Toán tử", draft: true },
        ],
      },
      {
        title: "Cấu trúc rẽ nhánh",
        lessons: [
          { slug: "cpp-if-else", title: "Câu lệnh if - else", draft: true },
          { slug: "cpp-switch-case", title: "Câu lệnh switch - case", draft: true },
        ],
      },
      {
        title: "Vòng lặp",
        lessons: [
          { slug: "cpp-for", title: "Vòng lặp for", draft: true },
          { slug: "cpp-while", title: "Vòng lặp while, do-while", draft: true },
        ],
      },
    ],
  },
];
