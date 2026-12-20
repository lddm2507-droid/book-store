// ============================================================
// ĐỀ KIỂM TRA THỬ TH04 · BOOKHUB (CSE122)
// Chỉ làm việc trong file này (và tùy chọn app.css).
// Không sửa các id sẵn có trong index.html.
// Dữ liệu mẫu nằm trong README.md và DE_BAI.md.
// ============================================================

// TODO 1 (Phần A - 2.0đ):
// - Khai báo mảng `books` (8 object từ README.md / DE_BAI.md).
// - Viết hàm formatVND(amount) định dạng tiền tệ Việt Nam (vd: 185.000 ₫).
// - Viết hàm renderCatalog(list) tạo cards vào #catalog bằng createElement + textContent.
//   Hiển thị: ảnh, badge danh mục, badge nổi bật (nếu có), tên sách, tác giả, giá hiện tại,
//   giá gốc gạch ngang (nếu có), trạng thái tồn kho, nút "Xem chi tiết" và "Thêm vào giỏ"
//   (disabled nếu stock === 0).

// TODO 2 (Phần B - 2.0đ):
// - Gắn listener cho #query (input), #category (change), #sort (change),
//   #inStockOnly (change), #resetFilters (click) và các link [data-category-link] trên navbar.
// - Lọc kết hợp theo từ khóa (tên sách HOẶC tác giả), danh mục, trạng thái còn hàng.
// - Sắp xếp theo: default | low | high | name-asc.
// - Cập nhật #resultCount và ẩn/hiện #empty.

// TODO 3 (Phần C - 1.0đ):
// - Mở #detailModal hiển thị đúng thông tin sách khi bấm "Xem chi tiết".
// - Gắn nút #modalAddBtn thêm chính cuốn sách đang xem vào giỏ.
// - Viết hàm showToast(message) hiển thị #cartToast với nội dung động ở #toastBody.

// TODO 4 (Phần D - 2.5đ):
// - Quản lý giỏ hàng (mảng object [{ id, qty }]).
// - addToCart(bookId): tăng số lượng nhưng KHÔNG vượt quá stock.
// - Render danh sách trong #cartItems, ẩn/hiện #cartEmpty, cập nhật #cartCount & #cartTotal.
// - Nút tăng (+), giảm (-) (về 0 thì xóa), xóa từng dòng.
// - Tính tạm tính, phí vận chuyển (30.000 ₫; miễn phí nếu tạm tính >= 500.000 ₫),
//   mã giảm giá (CSE122: -10%, FREESHIP: miễn ship, GIAM50K: -50.000 ₫ nếu tạm tính >= 300.000 ₫),
//   tổng thanh toán không âm.
// - Xóa toàn bộ giỏ qua modal xác nhận #confirmClearModal (không dùng confirm()).
// - Nút #checkoutBtn mô phỏng đặt hàng thành công.

// TODO 5 (Phần E - 1.5đ):
// - Bắt sự kiện submit của #contact, gọi e.preventDefault().
// - Đọc đầy đủ: họ tên, email, SĐT, chủ đề (select), hình thức phản hồi (radio),
//   nội dung (textarea), điều khoản (checkbox).
// - Kiểm tra checkValidity() + SĐT VN (/^0\d{9}$/) + nội dung >= 10 ký tự + tick điều khoản.
// - Báo lỗi inline bằng is-invalid / is-valid. Hợp lệ -> hiện tóm tắt ở #formStatus và reset().

// TODO 6 (Phần F - 1.0đ):
// - Lưu/khôi phục giỏ hàng và mã giảm giá trong localStorage (có try/catch khi JSON.parse).
// - Bật/tắt Light/Dark mode qua #themeToggle (thuộc tính data-bs-theme trên <html>) và lưu localStorage.
// - Cập nhật trạng thái active cho [data-nav-link] trên navbar.
