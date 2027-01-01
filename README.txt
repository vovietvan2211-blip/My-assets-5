CHỦ PHÒNG: mở <link web>/host.html. NGƯỜI CHƠI: quét QR trên trang đó.
NHẠC NỀN: bỏ file vào public/music/bgm.mp3

CHẠY TRÊN MÁY: cài Node.js 18 trở lên, mở terminal ở thư mục này, gõ: npm start
rồi mở http://localhost:3000
ĐƯA LÊN MẠNG (ví dụ Render, giống Nova City): Build: npm install, Start: npm start

GẮN ĐỒ HỌA: bỏ file vào public/img (tên đúng, chữ thường). Thiếu file nào thì game hiện như cũ.
Vật phẩm: env-1..4.png, tour-1..4.png, edu-1..4.png (vuông 512x512, nền trong)
Du khách: guest-1..4.png (Emma, Kenji, Sofia, Minjun)
Nền: bg-0.jpg .. bg-4.jpg (từ mờ sương đến sạch đẹp)
Trang trí hai bên: left.png, right.png (nền trong)

BỐ CỤC THEO BẢN VẼ
Nhân vật động: char-1..4 (.gif, .webp hoặc .png động), nền trong, khoảng 600x900, dưới 3 MB mỗi file
Nền bên nhân vật: bg-left.jpg (dọc, 480x1080). Nền bên chơi: bg-0..4.jpg
Nhánh văn hóa: culture-1..4.png. 4 nguồn: gen-1..4.png. Góc phải trên: corner.png

THAY NỀN (bỏ vào public/img, thiếu file thì giữ nền cũ)
bg-start.jpg màn đầu, bg-game.jpg cả màn chơi, bg-top.jpg thanh trên, bg-left.jpg cột nhân vật,
bg-tasks.jpg cột nhiệm vụ, bg-board.jpg khung bảng ghép, cell.png nền lưới ghép,
bg-quiz.jpg hộp câu hỏi, btn-quiz.png nút câu hỏi, bg-host.jpg trang chủ phòng

NHÂN VẬT: 6 người, ảnh char-1 .. char-6 (.gif/.webp/.png), nên dưới 1 MB mỗi file.
Tên và lời thoại: sửa public/characters.js
NỀN THÊM: bg-lobby (phòng chờ, tạm dừng), bg-howto (cách chơi), bg-end (kết thúc). Đuôi .jpg .png .gif .webp đều được.
ICON CHỌN NHÂN VẬT: public/img/icon-1 .. icon-6 (.png/.jpg/.webp/.gif), ảnh vuông 128x128
ẢNH PHỦ KÍN KHUNG NHÂN VẬT: char-1-full .. char-6-full (.gif/.webp/.png/.jpg), khổ dọc 360x900
