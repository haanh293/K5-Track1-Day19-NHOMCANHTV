# Lab ngày 19 · Three Prototypes, One Next Change — Nhóm `NHOMCANHTV`

> Danh sách thành viên và phân công xem tại [TEAM.md](./TEAM.md).
> Tài liệu thiết kế đầy đủ Chặng 1–4 xem tại [three-option-design-sheet.md](./three-option-design-sheet.md).
> Đường dẫn trải nghiệm 3 micro-prototype xem tại [prototype-link.md](./prototype-link.md).

---

## 1. Case của nhóm *(kế thừa từ Ngày 17)*

- **Case:** **Case 1 — AI Tutor: Chấm nhanh bài nộp**
- **Đầu vào từ Ngày 17:** Insight Summary *(Chưa đủ bằng chứng — tín hiệu đan xen giữa Pain A & Pain B kèm rủi ro nộp sát deadline)*, 3 Practice Notes (`2A202603605`, `2A202603571`, `2A202603669`) và Solution Parking Lot (7 ý tưởng).

---

## 2. Hypothesis Problem *(Chuẩn 5 thành tố — khoá từ Insight Summary ngày 17)*

> **Khi** đã hoàn thành phần lớn bài lab và bước vào khâu rà soát, đóng gói bài trước hạn nộp *(Situation)*, **học viên khóa học thực hành có bài nộp theo đề và rubric** *(User)* gặp khó khi **tự kiểm chứng xem bài làm đã đúng định dạng đầu ra và đủ độ sâu theo yêu cầu đánh giá hay chưa** *(Job)* bởi vì **thiếu tiêu chí chấm cụ thể kèm ví dụ minh họa và không có phản hồi đối chiếu đáng tin cậy trước khi chốt nộp** *(Barrier)*, dẫn đến **tốn nhiều thời gian xoay xở kiểm tra thủ công (~25 phút hỏi bạn, dò Discord, so bài cũ) nhưng vẫn nộp bài trong tâm lý lo lắng, thấp thỏm sợ sơ sài hoặc sót tiêu chí** *(Consequence)*.

- **Bằng chứng nối từ Ngày 17:** Thái (`2A202603927`) phân vân định dạng file/`README` và độ sâu giải thích vì thiếu ví dụ mẫu & tiêu chí chấm cụ thể; Trường (`2A202603378`) mất ~25 phút rà đề → lướt Discord → hỏi bạn & so bài lab cũ; Dương (`2A202603415`) *"rất là thấp thỏm"* vì không có feedback sau nộp, nhưng bấm nộp lúc còn ~30 phút khi bài chưa xong 100%.
- **Ẩn số trọng tâm cần buổi thử hôm nay trả lời:** Giữa tự soát bằng mẫu chuẩn (không AI), AI soi gợi mở theo yêu cầu, và AI tự quét & đề xuất sửa nhanh tại cổng nộp — người dùng thực sự thao tác, tin tưởng và chấp nhận đánh đổi nào dưới áp lực sát deadline (`28 phút`) và khi AI có mục không chắc chắn?

---

## 3. Three Solution Options *(Chung 70% bối cảnh & dữ liệu mẫu — Khác 30% cơ chế Người – AI)*

| Option | Tên & Mức tự trị | Cơ chế hoạt động cốt lõi | Sự đánh đổi chính (Trade-off) | Trải nghiệm Prototype |
| :--- | :--- | :--- | :--- | :--- |
| **Option A** | **Self-Check Rubric & Mẫu đối chiếu**<br>*(User-Led / Không AI)* | Bảng tự kiểm tra theo 4 tiêu chí rubric kèm **ví dụ mẫu "Đạt" / "Chưa đạt"** và kiểm tra quy tắc tĩnh đường dẫn file; không dùng suy luận AI. | 100% minh bạch, không lỗi AI, học sâu **⇄** Tốn công tự soi, dễ sót điểm mù lúc sát giờ. | [`prototypes/option-a.html`](./prototypes/option-a.html) |
| **Option B** | **On-Demand Diagnostic Co-pilot**<br>*(Human-in-the-Loop)* | Người dùng bấm gọi AI soi từng tiêu chí mình phân vân; AI trích dẫn rubric ↔ highlight đoạn bài kèm mức độ tự tin & câu hỏi gợi mở để tự sửa *(không chấm điểm, không viết hộ)*. | Bắt điểm mù cá nhân hóa, giữ quyền làm chủ **⇄** Phải tự viết lại (chậm hơn sát hạn), dễ sót mục không bấm soi. | [`prototypes/option-b.html`](./prototypes/option-b.html) |
| **Option C** | **Pre-Submit Auto Review & Quick-Fix**<br>*(AI-Initiated with Review)* | Khi bấm *"Nộp bài"*, AI tự quét toàn bài, ước lượng sơ bộ *(không phải điểm TA)*, đánh dấu lỗi và soạn sẵn bản **Diff sửa nhanh** *(chừa chỗ trống số liệu thật)* để user duyệt, sửa tay, bác bỏ hoặc giữ bản gốc nộp TA. | Nhanh nhất & quét toàn diện lúc sát giờ **⇄** Nguy cơ sửa đối phó, lệch kỳ vọng TA, cảm giác bị chặn bước nộp. | [`prototypes/option-c.html`](./prototypes/option-c.html) |

*(Trang điều phối luân phiên A/B/C: [`prototypes/index.html`](./prototypes/index.html) · Xem hướng dẫn link công khai tại [prototype-link.md](./prototype-link.md)).*

---

## 4. Đóng góp của từng thành viên *(Mỗi thành viên tự viết rõ phần đóng góp thực tế của mình)*

### Nguyễn Hà Anh — `2A202603605`
- **Option phụ trách:** Option A *(Self-Check Rubric & Mẫu đối chiếu)*
- **Đóng góp vào Human–AI Decision Table & dựng prototype:** *(Tự viết cụ thể phần bạn phụ trách và chỉnh sửa)*
- **Hỗ trợ đồng đội & kiểm thử:** *(Tự viết — test chéo Option B/C, dẫn dắt phiên test trọn bộ A/B/C với Thái `2A202603927`)*

### Lê Xuân Hạ — `2A202603571`
- **Option phụ trách:** Option B *(On-Demand Diagnostic Co-pilot)*
- **Đóng góp vào Human–AI Decision Table & dựng prototype:** *(Tự viết cụ thể phần bạn phụ trách và chỉnh sửa)*
- **Hỗ trợ đồng đội & kiểm thử:** *(Tự viết — test chéo Option A/C, dẫn dắt phiên test trọn bộ A/B/C với Trường `2A202603378`)*

### Phan Văn Cường — `2A202603669`
- **Option phụ trách:** Option C *(Pre-Submit Auto Review & Quick-Fix)*
- **Đóng góp vào Human–AI Decision Table & dựng prototype:** *(Tự viết cụ thể phần bạn phụ trách và chỉnh sửa)*
- **Hỗ trợ đồng đội & kiểm thử:** *(Tự viết — test chéo Option A/B, dẫn dắt phiên test trọn bộ A/B/C với Dương `2A202603415`)*

---

## 5. Dữ liệu kiểm thử & Bài học *(Hoàn thiện sau Chặng 6)*

> *Chi tiết 3 phiếu kiểm thử độc lập xem tại:*
> - [`prototype-feedback-2A202603605.md`](./prototype-feedback-2A202603605.md) *(Hà Anh dẫn test Thái `2A202603927` · Thứ tự `A → B → C`)*
> - [`prototype-feedback-2A202603571.md`](./prototype-feedback-2A202603571.md) *(Xuân Hạ dẫn test Trường `2A202603378` · Thứ tự `B → C → A`)*
> - [`prototype-feedback-2A202603669.md`](./prototype-feedback-2A202603669.md) *(Văn Cường dẫn test Dương `2A202603415` · Thứ tự `C → A → B`)*
> - *Bản tổng hợp đầy đủ xem tại:* [`group-feedback-synthesis.md`](./group-feedback-synthesis.md)

### Tóm tắt 3 phiên kiểm thử *(Fact-First — điền từ 3 phiếu feedback thật)*

| Phiên / Facilitator | Người test & Thứ tự | Hành vi nổi bật ở A / B / C | Sự đánh đổi người dùng chọn / né tránh |
| :--- | :--- | :--- | :--- |
| Phiên 1 — Hà Anh (`2A202603605`) | Thái (`2A202603927`) · `A → B → C` | *(Điền sau Chặng 6)* | *(Điền sau Chặng 6)* |
| Phiên 2 — Xuân Hạ (`2A202603571`) | Trường (`2A202603378`) · `B → C → A` | *(Điền sau Chặng 6)* | *(Điền sau Chặng 6)* |
| Phiên 3 — Văn Cường (`2A202603669`) | Dương (`2A202603415`) · `C → A → B` | *(Điền sau Chặng 6)* | *(Điền sau Chặng 6)* |

### Quyết định Next Change của nhóm & Ẩn số Still Unproven
- **Quy luật lặp lại (Patterns):** *(Điền sau 20 phút tổng hợp Chặng 6)*
- **Group Next Change *(chốt 1 thay đổi cụ thể cho iteration tiếp theo)*:** *"Với Hypothesis Problem này, nhóm đã thử nghiệm ba hướng giải quyết đối lập. Người dùng thực tế đã thao tác [hành vi A] và gặp trở ngại ở [điểm B], do đó ở vòng phát triển tiếp theo nhóm quyết định sẽ [Next Change]..."*
- **Still Unproven *(những điều vẫn chưa được chứng minh sau 3 phiên test)*:** *(Điền sau Chặng 6 — tuyệt đối không tuyên bố "đã validated")*

---

## 6. AI Support Log *(Tóm tắt — chi tiết xem tại [ai-support-log.md](./ai-support-log.md))*

- **Công cụ đã dùng & người dùng:** Cả 3 thành viên (`2A202603605`, `2A202603571`, `2A202603669`) sử dụng AI Assistant hỗ trợ chuẩn hóa khung Chặng 1–3, tạo bộ dữ liệu mẫu (`fixture.js`) + phản hồi AI giả lập (canned AI outputs), dựng khung mã nguồn HTML/CSS/JS cho 3 micro-prototype và rà soát Test Prompt không dẫn dắt.
- **Nhóm đã tự làm & tự chỉnh sửa:** Tự rà soát tính trung lập và sự cân bằng giữa 3 option, bấm kiểm thử chéo sửa lỗi tương tác giữa các màn hình, trực tiếp dẫn dắt 3 phiên test độc lập với người phỏng vấn ngày 17, tự ghi 3 bản `prototype-feedback-*.md`, tự tổng hợp `group-feedback-synthesis.md` và tự viết phần đóng góp cá nhân.
