# BookHub · Starter (Đề kiểm tra thử TH04)

## Cách chạy
Chạy từ thư mục này:

```bash
python -m http.server 5500
```

Sau đó mở trình duyệt tại `http://localhost:5500/application/` (hoặc mở `application/index.html` bằng Live Server trong VS Code).

Bootstrap 5.3.8 và ảnh SVG được cung cấp cục bộ. Không cần backend hoặc Internet.

## Lưu ý
- Bạn **chỉ cần chỉnh sửa** `application/app.js` (và bổ sung CSS ở `application/app.css` nếu muốn).
- Không sửa các `id` sẵn có trong `application/index.html`.
- Dữ liệu mẫu nằm bên dưới (và trong `DE_BAI.md`).

## Dữ liệu mẫu `books`

```js
const books = [
  {
    id: 1,
    title: "Lập trình JavaScript hiện đại",
    category: "Lập trình",
    author: "Nguyễn Minh Quân",
    price: 185000,
    originalPrice: 220000,
    stock: 8,
    pages: 340,
    badge: "Bán chạy",
    image: "assets/book-1.svg",
    shortDesc: "ES6+, DOM, Events và LocalStorage thực chiến.",
    description: "Cuốn sách hướng dẫn từng bước từ nền tảng cú pháp JavaScript hiện đại đến xây dựng ứng dụng web tương tác không cần framework, kèm bài tập DOM và giỏ hàng."
  },
  {
    id: 2,
    title: "HTML & CSS từ gốc đến Responsive",
    category: "Lập trình",
    author: "Trần Thu Hà",
    price: 149000,
    originalPrice: null,
    stock: 12,
    pages: 280,
    badge: "Mới",
    image: "assets/book-2.svg",
    shortDesc: "Flexbox, Grid và Bootstrap 5 qua dự án mẫu.",
    description: "Tài liệu thực hành bố cục web chuẩn ngữ nghĩa, xây dựng giao diện thích ứng mobile/tablet/desktop và làm chủ các component Bootstrap 5."
  },
  {
    id: 3,
    title: "Tư duy phản biện trong học tập",
    category: "Kỹ năng",
    author: "Lê Hoàng Nam",
    price: 115000,
    originalPrice: 135000,
    stock: 5,
    pages: 220,
    badge: null,
    image: "assets/book-3.svg",
    shortDesc: "Rèn luyện phân tích vấn đề và trình bày logic.",
    description: "Cung cấp khung câu hỏi kiểm chứng giả định, cách đọc hiểu tài liệu kỹ thuật sâu hơn và kỹ năng bảo vệ lập luận khi làm việc nhóm."
  },
  {
    id: 4,
    title: "Quản lý thời gian cho sinh viên IT",
    category: "Kỹ năng",
    author: "Phạm Gia Bảo",
    price: 95000,
    originalPrice: null,
    stock: 0,
    pages: 196,
    badge: "Tạm hết",
    image: "assets/book-4.svg",
    shortDesc: "Phương pháp học sâu và cân bằng đồ án.",
    description: "Tổng hợp kỹ thuật chia khối thời gian, chống trì hoãn khi làm bài thực hành lớn và lập kế hoạch ôn thi hiệu quả."
  },
  {
    id: 5,
    title: "Mùa hè bên hiên nhà",
    category: "Văn học",
    author: "Đỗ Khánh Linh",
    price: 89000,
    originalPrice: null,
    stock: 15,
    pages: 248,
    badge: null,
    image: "assets/book-5.svg",
    shortDesc: "Tập truyện ngắn nhẹ nhàng về tuổi trẻ.",
    description: "Mười hai truyện ngắn giàu cảm xúc xoay quanh tình bạn, những chuyến đi đầu đời và khoảng lặng bình yên sau giờ học."
  },
  {
    id: 6,
    title: "Những lá thư gửi tương lai",
    category: "Văn học",
    author: "Vũ Anh Tuấn",
    price: 129000,
    originalPrice: 155000,
    stock: 4,
    pages: 312,
    badge: "Giảm giá",
    image: "assets/book-6.svg",
    shortDesc: "Hành trình trưởng thành qua 12 bức thư.",
    description: "Tác phẩm kể lại câu chuyện của hai người bạn trao đổi thư từ suốt bốn năm đại học, ghi dấu những lựa chọn và trưởng thành."
  },
  {
    id: 7,
    title: "Thiết kế UI/UX căn bản",
    category: "Thiết kế",
    author: "Hoàng Thảo Vy",
    price: 235000,
    originalPrice: 280000,
    stock: 6,
    pages: 296,
    badge: "Bán chạy",
    image: "assets/book-7.svg",
    shortDesc: "Bố cục, màu sắc, typography và khả năng truy cập.",
    description: "Hướng dẫn thiết kế giao diện thân thiện người dùng từ wireframe đến prototype, đặc biệt chú trọng phân cấp thị giác và tương phản."
  },
  {
    id: 8,
    title: "Hệ thống màu sắc cho Web",
    category: "Thiết kế",
    author: "Bùi Đức Anh",
    price: 165000,
    originalPrice: null,
    stock: 3,
    pages: 210,
    badge: "Mới",
    image: "assets/book-8.svg",
    shortDesc: "Tạo bảng màu tương phản chuẩn và Dark Mode.",
    description: "Phân tích cách phối màu HSL, xây dựng design tokens bằng CSS variables và chuyển đổi mượt mà giữa giao diện sáng và tối."
  }
];
```

## Mã giảm giá quy ước
- `CSE122`: Giảm 10% trên tạm tính.
- `FREESHIP`: Miễn phí vận chuyển (30.000 ₫).
- `GIAM50K`: Giảm 50.000 ₫ cho đơn có tạm tính từ 300.000 ₫ trở lên.
- Mặc định: Phí vận chuyển **30.000 ₫**, miễn phí khi tạm tính từ **500.000 ₫**.
