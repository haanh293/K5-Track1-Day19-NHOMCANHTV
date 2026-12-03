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

## 4. Đóng góp của từng thành viên

### Nguyễn Hà Anh — `2A202603605`
- **Option phụ trách:** Option A *(Self-Check Rubric & Mẫu đối chiếu)*
- **Đóng góp vào Human–AI Decision Table & dựng prototype:** Kế thừa dữ kiện phỏng vấn Ngày 17 của Thái (`2A202603927`) để cùng nhóm khóa Hypothesis Problem và thiết kế cực **User-Led / Không AI** cho Option A trên đủ 4 trụ cột Human–AI Decision Table (khẳng định không chấm tự động, chỉ kiểm tra quy tắc tĩnh vị trí tệp `results/`, đối chiếu bằng trích dẫn Rubric kèm 2 thẻ *Mẫu Đạt / Chưa đạt*, hỗ trợ tự tick, sửa trực tiếp, Undo và bỏ qua checklist). Phụ trách hoàn thiện prototype [`prototypes/option-a.html`](./prototypes/option-a.html), đồng thời khởi tạo cấu trúc repo `K5-Track1-Day19-NHOMCANHTV`, bộ tài nguyên dùng chung 70% ([`prototypes/shared/styles.css`](./prototypes/shared/styles.css), [`prototypes/shared/fixture.js`](./prototypes/shared/fixture.js), [`prototypes/index.html`](./prototypes/index.html)) và khung tài liệu Chặng 1–5 ([`three-option-design-sheet.md`](./three-option-design-sheet.md), [`prototype-link.md`](./prototype-link.md)) với sự hỗ trợ kỹ thuật của AI Assistant rồi tự kiểm duyệt độ cân bằng giữa 3 phương án.
- **Hỗ trợ đồng đội & kiểm thử:** Trực tiếp điều phối **Phiên 1** (thứ tự `A → B → C`) với tester **Thái (`2A202603927`)** và ghi chép phiếu [`prototype-feedback-2A202603605.md`](./prototype-feedback-2A202603605.md) (ghi nhận hành vi xem trạng thái nộp trước, kiểm tra `error_log.txt`, các điểm do dự tại bảng Rubric / cấu trúc thư mục / ước lượng sơ bộ, thao tác *Dismiss* - *Khôi phục `v0`* - *Edit* và lựa chọn Option A). Chuẩn hóa mẫu phiếu kiểm thử Chặng 5–6, tổng hợp đối chiếu 3 phiếu feedback thật của nhóm vào [`group-feedback-synthesis.md`](./group-feedback-synthesis.md), Mục 5 `README.md` và cập nhật [`ai-support-log.md`](./ai-support-log.md) theo 5 Quality Gates.

### Lê Xuân Hạ — `2A202603571`
- **Option phụ trách:** Option B *(On-Demand Diagnostic Co-pilot)*
- **Đóng góp vào Human–AI Decision Table & dựng prototype:** Kế thừa dữ kiện phỏng vấn Ngày 17 của Trường (`2A202603378` — tốn ~25 phút rà đề và hỏi bạn trước lúc nộp) để cùng nhóm xây dựng cực **Human-in-the-Loop** cho Option B trên 4 trụ cột Human–AI Decision Table: ghi rõ giới hạn AI không chấm điểm và không viết hộ, chỉ kích hoạt khi người học chủ động bấm *"Nhờ AI soi mục này"*, đặt song song căn cứ Rubric với đoạn bài được highlight, cài cảnh báo viền vàng `Độ tự tin: Trung bình` ở Tiêu chí 2, và bố trí đầy đủ công cụ kiểm soát (*Stop / Hủy soi*, *Edit*, *Dismiss*, *Undo*, *Fallback xem mẫu chuẩn*). Phụ trách rà soát luồng tương tác và kịch bản câu hỏi gợi mở cho prototype [`prototypes/option-b.html`](./prototypes/option-b.html), cùng nhóm tinh chỉnh dữ liệu mẫu Lab 04 (`23:31`, còn 28 phút) trong `fixture.js` để đảm bảo tính trung lập so với Option A và C.
- **Hỗ trợ đồng đội & kiểm thử:** Trực tiếp điều phối **Phiên 2** (thứ tự `B → C → A`) với tester **Trường (`2A202603378`)** và hoàn thiện phiếu [`prototype-feedback-2A202603571.md`](./prototype-feedback-2A202603571.md) (chỉ ra nhiều dữ kiện phản chứng sắc bén: tester bỏ qua thẻ *Mẫu Đạt/Chưa đạt* ở A, cố bấm thanh sidebar không click được ở B, lấn cấn khi đọc log thô `error_log.txt` và chỉ dừng ở *View* tại C, chọn Option C vì tốc độ nhưng vẫn yêu cầu tự điền số liệu thật Mục 3 và tự quyết Mục 2). Cung cấp bằng chứng then chốt về rào cản đọc log thô `error_log.txt` và nhu cầu giữ quyền tự điền số liệu thật cho phiên tổng hợp nhóm (`group-feedback-synthesis.md`), trực tiếp định hình hạng mục thẻ tóm tắt số liệu trích dẫn từ `error_log.txt` trong *Group Next Change*.

### Phan Văn Cường — `2A202603669`
- **Option phụ trách:** Option C *(Pre-Submit Auto Review & Quick-Fix)*
- **Đóng góp vào Human–AI Decision Table & dựng prototype:** Kế thừa dữ kiện phỏng vấn Ngày 17 của Dương (`2A202603415` — nộp sát giờ lúc còn ~30 phút và thấp thỏm vì thiếu feedback) để cùng nhóm thiết kế cực **AI-Initiated with Review** cho Option C trên 4 trụ cột Human–AI Decision Table: đặt banner miễn trừ cố định *"không phải điểm chính thức của TA"* kèm khoảng ước lượng thay vì điểm cứng, nguyên tắc không tự ghi đè và không tự bịa số liệu (chừa chỗ trống `[...]` trong Diff Preview), chặn nút *"Áp dụng tất cả"* ở Tiêu chí 2 bất định, cùng đầy đủ cơ chế thoát hiểm (*Bỏ qua AI — Nộp thẳng bản gốc cho TA*, *Sửa tay đề xuất*, *Bác bỏ*, *Hoàn tác*, *Khôi phục bản gốc `v0`*). Phụ trách hoàn thiện và kiểm tra luồng cổng rà soát tự động kèm Diff Preview của prototype [`prototypes/option-c.html`](./prototypes/option-c.html), phối hợp rà soát các rào chắn rủi ro khi AI nhận định sai ở Chặng 3–4.
- **Hỗ trợ đồng đội & kiểm thử:** Trực tiếp điều phối **Phiên 3** (thứ tự `C → A → B`) với tester **Lê Thái Dương (`2A202603415`)** và hoàn thiện phiếu [`prototype-feedback-2A202603669.md`](./prototype-feedback-2A202603669.md) (ghi nhận chi tiết tester dừng ~5 giây vì 4 thẻ Diff kèm ngoặc vuông `[...]` ở C gây *"ngợp"*, chủ động *Bác bỏ* Tiêu chí 2 và *Sửa tay* Tiêu chí 3, sửa ngay `error_log.txt` nhờ badge đỏ quy tắc tĩnh ở A, chọn Option B để giữ quyền làm chủ và vẫn dùng *Fallback: Xem mẫu chuẩn* ở Tiêu chí 4). Đóng góp trực tiếp các phát hiện phản chứng về cảm giác ngợp ở Option C và đề xuất ghép kiểm tra quy tắc tĩnh tệp cùng *Mẫu chuẩn* vào nền Option B — trở thành trục cốt lõi cho quyết định *Group Next Change* của cả nhóm.

---

## 5. Dữ liệu kiểm thử & Bài học *(Tổng hợp từ 3 phiên test thực tế — Chặng 6)*

> *Chi tiết 3 phiếu kiểm thử độc lập xem tại:*
> - [`prototype-feedback-2A202603605.md`](./prototype-feedback-2A202603605.md) *(Hà Anh dẫn test Thái `2A202603927` · Thứ tự `A → B → C`)*
> - [`prototype-feedback-2A202603571.md`](./prototype-feedback-2A202603571.md) *(Xuân Hạ dẫn test Trường `2A202603378` · Thứ tự `B → C → A`)*
> - [`prototype-feedback-2A202603669.md`](./prototype-feedback-2A202603669.md) *(Văn Cường dẫn test Dương `2A202603415` · Thứ tự `C → A → B`)*
> - *Bản tổng hợp đối chiếu đầy đủ 5 tiêu chí xem tại:* [`group-feedback-synthesis.md`](./group-feedback-synthesis.md)

### Tóm tắt 3 phiên kiểm thử *(Fact-First — bám sát 3 phiếu feedback thật)*

| Phiên / Facilitator | Người test & Thứ tự | Hành vi nổi bật ở A / B / C | Phương án chọn & Đánh đổi then chốt |
| :--- | :--- | :--- | :--- |
| **Phiên 1** — Nguyễn Hà Anh (`2A202603605`) | Thái (`2A202603927`) · `A → B → C` | Nhìn trạng thái nộp bài trước; kiểm tra `error_log.txt` ở A và cả 3 minh chứng ở B & C; do dự ở bảng đối chiếu Rubric (A), cấu trúc thư mục (B) và ước lượng sơ bộ toàn bài (C); dùng *Dismiss* (A), *Khôi phục `v0`* (B) và *Edit* (C). | **Chọn Option A:** Hy sinh tốc độ/gợi ý từ AI để ưu tiên tự đối chiếu và kiểm soát hoàn toàn việc sửa bài. |
| **Phiên 2** — Lê Xuân Hạ (`2A202603571`) | Trường (`2A202603378`) · `B → C → A` | Nhìn bối cảnh/`README.md` trước; ở A bỏ qua hẳn thẻ Mẫu Đạt/Chưa đạt và dùng *Edit* trực tiếp; ở B cố bấm sidebar không click được; ở C lấn cấn khi đọc log thô `error_log.txt` và chỉ dừng ở *View* thay vì dứt khoát Áp dụng/Bác bỏ. | **Chọn Option C:** Đổi quyền kiểm soát từng mục lấy tốc độ quét toàn bài (*"bấm Nộp là nó tự rà hết giúp mình"*), nhưng vẫn muốn tự điền số liệu thật Mục 3 & tự quyết Mục 2 viền vàng; còn lấn cấn điểm AI ≠ điểm TA. |
| **Phiên 3** — Phan Văn Cường (`2A202603669`) | Dương (`2A202603415`) · `C → A → B` | Ở C dừng ~5 giây vì 4 thẻ Diff gây *"ngợp"* và thấy xóa ngoặc vuông `[...]` ở Mục 3 rườm rà, bấm *Bác bỏ* Mục 2 và *Sửa tay* Mục 3; ở A sửa ngay file `error_log.txt` nhờ badge đỏ quy tắc tĩnh; ở B chủ động gọi soi Mục 3 trước, bấm *Bỏ qua* Mục 2 và mở *Fallback: Xem mẫu chuẩn* ở Mục 4. | **Chọn Option B:** Chấp nhận tự gõ lại (chậm hơn C) để giữ văn phong và quyền làm chủ; mong muốn B hiện sẵn cảnh báo quy tắc tĩnh cho cấu trúc tệp từ đầu. |

### Quyết định Next Change của nhóm & Ẩn số Still Unproven
- **Quy luật lặp lại (Patterns):**
  1. **Phân hóa 1 A – 1 B – 1 C:** Không có mức tự trị đơn lẻ nào thắng tuyệt đối, nhưng **3/3 người đều kiểm tra hiện trạng bài làm gốc trước** và **3/3 người đều giữ quyền kiểm soát ở số liệu thật / mục bất định** (không áp dụng mù quáng).
  2. **Điểm nghẽn chung ở Option C & cầu nối `error_log.txt`:** 3/3 người đều có điểm khựng tại Option C (ước lượng sơ bộ, đọc log thô, ngợp 4 thẻ Diff + ngoặc vuông `[...]`), đồng thời khâu đối chiếu chéo giữa cấu trúc tệp – rubric – `error_log.txt` gây chậm ở A & B.
- **Group Next Change *(đúng 1 thay đổi cụ thể cho iteration tiếp theo)*:**
  > *"Với Hypothesis Problem này, nhóm đã thử nghiệm ba hướng giải quyết đối lập (kết quả 1 A – 1 B – 1 C). Người dùng thực tế đều kiểm tra hiện trạng bài trước và muốn tự chủ với số liệu thật/mục bất định, nhưng gặp trở ngại lặp lại ở cầu nối giữa lỗi quy cách tệp, dữ liệu thô trong `error_log.txt` và việc Option C bung 4 bản Diff chứa `[...]` gây ngợp; do đó ở vòng phát triển tiếp theo nhóm quyết định **xây dựng không gian rà soát lai trên nền Option B (Soi theo yêu cầu), tích hợp sẵn kiểm tra quy tắc tĩnh cho cấu trúc tệp và thẻ tóm tắt số liệu trích dẫn trực tiếp từ `error_log.txt` (kèm Mẫu Đạt rút gọn) ngay cạnh câu hỏi gợi mở của từng tiêu chí**."*
- **Still Unproven *(chưa thể chứng minh sau 3 phiên test — không tuyên bố validated)*:**
  1. Bản lai trên nền Option B có thỏa mãn được cả nhóm ưu tiên tốc độ sát hạn (chọn C) và nhóm ngại AI (chọn A) hay không.
  2. Hành vi thực tế khi chỉ còn 3–5 phút sát deadline trên chính bài lab do học viên tự viết (khác với kịch bản giả lập 28 phút và có thể chịu thiên lệch người quan sát).
  3. Tác động thực tế lên chất lượng bài nộp và điểm chấm chính thức của TA, cũng như phản ứng của học viên mới ít kinh nghiệm đọc rubric khi gặp cảnh báo *Độ tự tin: Trung bình*.

---

## 6. AI Support Log *(Tóm tắt — chi tiết xem tại [ai-support-log.md](./ai-support-log.md))*

- **Công cụ đã dùng & người dùng:** Cả 3 thành viên (`2A202603605`, `2A202603571`, `2A202603669`) sử dụng AI Assistant *(Antigravity / Gemini)* hỗ trợ chuẩn hóa khung Chặng 1–3, tạo bộ dữ liệu mẫu (`fixture.js`) + phản hồi AI giả lập (canned AI outputs), dựng khung mã nguồn HTML/CSS/JS cho 3 micro-prototype, rà soát Test Prompt không dẫn dắt, và hỗ trợ đối chiếu/cấu trúc hóa bảng tổng hợp từ 3 phiếu feedback thật của nhóm.
- **Nhóm đã tự làm & tự chỉnh sửa:** Tự rà soát tính trung lập và sự cân bằng giữa 3 option, bấm kiểm thử chéo trước khi test, trực tiếp dẫn dắt 3 phiên kiểm thử độc lập với 3 người đã phỏng vấn ngày 17 (Thái, Trường, Dương), tự ghi 3 bản `prototype-feedback-*.md`, tự đối chiếu và kiểm duyệt kết luận *Next Change* / *Still Unproven*, và từng thành viên tự viết phần đóng góp cá nhân ở Mục 4.
