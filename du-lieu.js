/* SỬA GIÁ, SUẤT, GÓI Ở ĐÂY. Không cần đụng file khác. */
window.TM = {
  zalo: '0342667112',
  conSuat: 3,                 // còn mấy suất trong 3 suất đầu
  goi: [
    { ma: 'gon', ten: 'Gọn', gia: 1500000, lau: 'khoảng 10 ngày', cau: 'Đủ thông tin, gọn gàng, khách tìm là thấy.',
      co: ['Dựng trên bộ khung của trang Sương, đổi màu, chữ, ảnh theo quán', 'Có ảnh xem trước khi gửi link qua Zalo, Facebook', '2 vòng chỉnh sửa', 'Sửa lỗi miễn phí 3 tháng'] },
    { ma: 'rieng', ten: 'Riêng', gia: 2900000, lau: '14 đến 21 ngày', cau: 'Có một nét mà khách nhớ, không lẫn quán khác.', nen: true, nhan: 'Hợp đa số quán',
      co: ['Mọi thứ của gói Gọn', 'Phần đầu trang vẽ riêng cho quán', 'Một hiệu ứng theo câu chuyện quán, như cuộn để rang hạt ở trang Sương', 'Tên miền .com năm đầu', '3 vòng chỉnh sửa', 'Sửa lỗi miễn phí 3 tháng'] },
    /* Gói này là đề xuất. Muốn bỏ thì đổi hien: true thành hien: false */
    { ma: 'dienanh', ten: 'Điện ảnh', gia: 5900000, lau: 'hẹn theo từng quán', cau: 'Khách chưa tới mà đã thấy không khí quán.', hien: true, vip: true, nhan: 'Làm kỹ nhất',
      /* dòng nào có tên cảnh thì bấm vào là phim trên thẻ đổi theo */
      co: ['Mọi thứ của gói Riêng', ['Ý tưởng mở đầu nghĩ riêng cho quán', 'doi'], ['Video, ảnh của quán tràn màn hình', 'rot'], ['Chỗ để khách tự tay chạm và kéo', 'meo'], ['Thực đơn kể bằng hình lớn', 'mon'], ['Âm thanh thật của quán', 'lua']],
      ghi: 'Quán cần có ảnh và video đẹp, hoặc trả riêng tiền chụp.' }
  ],
  them: [
    { ten: 'Tên miền .com năm đầu', gia: 350000, saN: ['rieng', 'dienanh'] },
    { ten: 'Thêm một vòng chỉnh sửa', gia: 300000 },
    { ten: 'Đổi nội dung dịp lễ, Tết', gia: 200000, ghi: 'một lần' }
  ],
  sau: [
    { ten: 'Quán tự lo', gia: 0, ghi: 'trang vẫn chạy bình thường' },
    { ten: 'Giữ nhịp', gia: 150000, ghi: 'kiểm tra trang mỗi tháng, sửa lỗi, nhắc gia hạn tên miền' }
  ],
  mon: [['Cà phê sữa đá', 29], ['Bạc xỉu', 35], ['Cà phê muối', 39], ['Trà sen vàng', 45]]
};
