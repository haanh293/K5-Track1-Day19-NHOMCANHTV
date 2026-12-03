# Group Feedback Synthesis — Tổng Hợp 3 Phiên Kiểm Thử & Chốt Next Change

- **Nhóm:** `NHOMCANHTV` · **Case:** Case 1 — AI Tutor: Chấm nhanh bài nộp
- **Nguồn dữ liệu thô:**
  - Feedback 1 (`A → B → C`): [`prototype-feedback-2A202603605.md`](./prototype-feedback-2A202603605.md) *(Nguyễn Hà Anh → Thái `2A202603927`)*
  - Feedback 2 (`B → C → A`): [`prototype-feedback-2A202603571.md`](./prototype-feedback-2A202603571.md) *(Lê Xuân Hạ → Trường `2A202603378`)*
  - Feedback 3 (`C → A → B`): [`prototype-feedback-2A202603669.md`](./prototype-feedback-2A202603669.md) *(Phan Văn Cường → Dương `2A202603415`)*

---

## 1. Bảng Tổng Hợp Phản Hồi Toàn Đội (20 phút tổng hợp)

| Nội dung đối chiếu | Feedback 1 *(Thái · `A→B→C`)* | Feedback 2 *(Trường · `B→C→A`)* | Feedback 3 *(Dương · `C→A→B`)* | Quy luật lặp lại (Pattern) hoặc Điểm đối lập |
| :--- | :--- | :--- | :--- | :--- |
| **First Action:** Điểm chạm đầu tiên | **A:** Nhìn *"Trạng thái nộp bài"* trước, rồi bấm *"Mở Bảng tự kiểm tra..."*.<br>**B:** Nhìn và bấm *"Vào không gian rà soát..."*.<br>**C:** Nhìn dòng chữ bên dưới nút *"Nộp bài"*, rồi bấm *"Nộp bài"*. | **B:** Nhìn *"Bối cảnh bài nộp chung"* trước.<br>**C:** Đọc *"Nội dung báo cáo trong README.md"* trước.<br>**A:** Bấm *"Mở Bảng tự kiểm tra theo Rubric (Không dùng AI) →"*. | **C:** Đọc lướt tệp & 4 mục `README.md`, rồi bấm *"Nộp bài"*.<br>**A:** Vào bảng kiểm, nhìn ngay badge đỏ Tiêu chí 1 & bấm chuyển `error_log.txt`.<br>**B:** Lướt banner giới hạn AI, chủ động gọi soi Tiêu chí 3 & 1 trước. | **Pattern (3/3 người):** Trước khi tin hay dùng công cụ, cả 3 tester đều nhìn vào **trạng thái/nội dung bài làm gốc hoặc dòng giới hạn** trước tiên. Không có ai cần *Help Needed* để biết nút bắt đầu. |
| **Major Breakdown:** Điểm tắc nghẽn lớn nhất | **A:** Do dự ở *Bảng tự đối chiếu Rubric*.<br>**B:** Do dự ở *Cấu trúc thư mục nộp bài*.<br>**C:** Do dự ở *Ước lượng sơ bộ toàn bài*. | **B:** Cố bấm thanh sidebar nhưng không click được.<br>**C:** Chưa hiểu nội dung trong phần *Mở xem nhanh `error_log.txt`* (log thô).<br>**A:** Bỏ qua Mẫu Đạt/Chưa đạt; lấn cấn tại phần nội dung `README.md`. | **C:** Dừng ~5 giây vì 4 thẻ Diff + 2 cột dài gây *"ngợp"*; khựng ở Tiêu chí 3 vì phải xóa nhiều ngoặc vuông `[...]`.<br>**A:** Mất công cuộn chéo giữa Mẫu – Bài – `error_log.txt` lúc còn 28 phút.<br>**B:** Dừng ~3 giây ở cảnh báo vàng Tiêu chí 2 rồi quyết định không sửa. | **Pattern lặp lại (3/3 người gặp khựng ở C):** Cả 3 đều có điểm do dự tại Option C (ước lượng sơ bộ, đọc `error_log.txt` thô, ngợp 4 thẻ Diff + ngoặc vuông `[...]`).<br>**Điểm nghẽn chung ở A & B:** Dò chéo giữa cấu trúc tệp, rubric và số liệu log còn tốn công thao tác. |
| **Control Taken:** Cách người dùng lấy lại quyền kiểm soát | **A:** Dùng *Dismiss*.<br>**B:** Dùng *Khôi phục `v0`*.<br>**C:** Dùng *Edit*. *(Kiểm tra `error_log.txt` ở A; kiểm tra cả 3 minh chứng ở B & C).* | **B:** Đọc minh chứng & dùng *Edit* tự sửa.<br>**C:** Đọc minh chứng nhưng chỉ dùng *View* (xem trước), chưa dứt khoát Áp dụng/Bác bỏ.<br>**A:** Bỏ qua mẫu, chỉ dùng *Edit* sửa trực tiếp. | **C:** Bấm *Bác bỏ* Tiêu chí 2, *Sửa tay đề xuất* Tiêu chí 3, thử *Hoàn tác*.<br>**A:** Chuyển file `error_log.txt`, dùng *Nhảy tới sửa bài*.<br>**B:** Bấm *Bỏ qua* Tiêu chí 2, *Nhảy tới tự sửa* Tiêu chí 3–4, mở *Fallback: Xem mẫu chuẩn*. | **Pattern (3/3 người):** Người dùng **không chấp nhận AI tự động một cách mù quáng** — đều đọc minh chứng ở B/C (3/3) và chủ động dùng công cụ kiểm soát (*Edit / Sửa tay / Bác bỏ / Khôi phục `v0` / View cẩn trọng*) thay vì bấm áp dụng hết. |
| **Selected Option:** Phương án được chọn | **Option A** | **Option C** | **Option B** | **Đối lập hoàn toàn (1 A · 1 B · 1 C):** Không có một mức tự trị đơn lẻ nào thắng tuyệt đối — mỗi lựa chọn gắn với ưu tiên khác nhau dưới áp lực 28 phút. |
| **Key Trade-off:** Sự đánh đổi then chốt | Chấp nhận chậm hơn (hy sinh tốc độ/gợi ý AI) để đổi lấy **tự đối chiếu và kiểm soát hoàn toàn** việc sửa bài. | Chấp nhận giao quyền soi từng mục để đổi lấy **tốc độ & quét toàn diện** (*"bấm Nộp là nó tự rà hết giúp mình"*), nhưng vẫn **muốn tự điền số liệu thật Mục 3 & tự quyết Mục 2 viền vàng**; còn lấn cấn điểm AI ≠ điểm TA. | Chấp nhận tốn thêm chút thời gian tự gõ lại (so với C) để giữ **văn phong cá nhân & quyền làm chủ**, không bị cảm giác nộp bài xong mới bị AI chặn lại viết đè; muốn B có sẵn kiểm tra quy tắc tĩnh file & mẫu chuẩn dễ thấy hơn. | **Mâu thuẫn cốt lõi:** **Tốc độ quét tự động** (C) ⇄ **Quyền làm chủ nội dung & không bị ngợp/viết đè** (A, B). Nhưng cả 3 đều gặp nhau ở nhu cầu **tự nắm quyền với số liệu thật & mục AI chưa chắc**. |

---

## 2. Quyết định hành động tiếp theo của cả nhóm (GATE 5: Learning, Not Praise)

### Đúng MỘT Next Change duy nhất nhóm thống nhất chốt cho vòng tiếp theo

> *"Với Hypothesis Problem này, nhóm đã thử nghiệm ba hướng giải quyết đối lập và thu được kết quả phân hóa 1 A – 1 B – 1 C. Người dùng thực tế đều kiểm tra hiện trạng bài làm trước, chủ động giữ quyền kiểm soát với số liệu thật và mục bất định, nhưng gặp trở ngại lặp lại ở **cầu nối giữa lỗi quy cách tệp, dữ liệu thô trong `error_log.txt` và cách hiển thị gợi ý sửa** (bị ngợp khi Option C bung 4 bản Diff chứa ngoặc vuông `[...]` cùng lúc và lấn cấn đọc log thô; trong khi Option A/B lại bắt người dùng dò chéo thủ công quá nhiều bước). Do đó, ở vòng phát triển tiếp theo, nhóm quyết định **xây dựng một không gian rà soát lai trên nền Option B (Soi theo yêu cầu) tích hợp sẵn kiểm tra quy tắc tĩnh cho cấu trúc tệp và thẻ tóm tắt số liệu trích dẫn trực tiếp từ `error_log.txt` (kèm Mẫu Đạt rút gọn) đặt ngay cạnh câu hỏi gợi mở của từng tiêu chí** — thay vì bắt đọc log thô hoặc bung sẵn 4 bản viết lại có chỗ trống `[...]` ngay lúc bấm Nộp."*

### Dữ kiện thực tế cụ thể từ 3 cuộc thử nghiệm dẫn dắt nhóm đến quyết định này
1. **Lý do lấy Option B làm khung chính (không dùng cổng tự động bung 4 Diff của C làm mặc định):**
   - Cả 3 tester đều có điểm khựng ở Option C: Thái do dự ở *Ước lượng sơ bộ toàn bài* (`2A202603605`); Trường chỉ dùng *View* chưa dứt khoát ra quyết định và còn lấn cấn điểm AI ≠ điểm TA (`2A202603571`); Dương dừng ~5 giây và nói *"Nhìn 4 bản viết lại cùng lúc hơi ngợp, lại phải ngồi xóa mấy chỗ ngoặc vuông `[...]` đi điền lại"*, ngược lại nhận xét về B *"Bản B vừa tay nhất, AI chỉ chỗ thiếu rồi hỏi ngược lại để mình tự sửa, không bị cảm giác mất quyền kiểm soát"* (`2A202603669`).
   - Đồng thời, kể cả người chọn C (Trường) cũng khẳng định quyền tự điền số liệu thật: *"Phần số liệu Mục 3 mình muốn tự điền, không muốn AI điền số giùm."* (`2A202603571`).
2. **Lý do tích hợp sẵn kiểm tra quy tắc tĩnh cho tệp & thẻ Mẫu Đạt gọn (từ Option A) vào nền B:**
   - Thái do dự ở mục *Cấu trúc thư mục nộp bài* trong B (`2A202603605`); Dương sửa ngay `error_log.txt` nhờ badge đỏ quy tắc tĩnh ở A và đề xuất B nên hiện sẵn lỗi thư mục ngay từ đầu mà không cần tốn lượt bấm gọi AI, đồng thời bạn vẫn bấm `Fallback: Xem mẫu chuẩn` ở Tiêu chí 4 của B (`2A202603669`).
3. **Lý do "dịch" tóm tắt số liệu `error_log.txt` ngay cạnh tiêu chí thay vì bắt tự đọc log thô:**
   - Trường bị kẹt vì *chưa hiểu nội dung trong phần Mở xem nhanh `error_log.txt`* ở C (`2A202603571`); Dương mất công cuộn qua lại giữa Mẫu – Bài – `error_log.txt` ở A (`2A202603669`); Thái cũng phải tự mở `error_log.txt` đối chiếu ở cả 3 option (`2A202603605`).

### Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH ĐƯỢC (Still Unproven) sau 3 phiên test
> *Nhóm tuyệt đối không tuyên bố giải pháp đã được chứng minh (validated) sau 3 phiên kiểm thử ngắn.*

1. **Tính đại diện và sự phân hóa nhóm người dùng (1 A · 1 B · 1 C):** Mới có 3 người dùng trên 1 bài mẫu cố định; chưa đủ bằng chứng để biết phương án lai trên nền Option B có thỏa mãn được nhóm ưu tiên tốc độ tuyệt đối như Trường (chọn C) và nhóm ngại AI như Thái (chọn A) hay không.
2. **Hành vi thực tế khi cạn giờ thật (<5–10 phút) trên bài lab do chính học viên tự viết:** Trong kịch bản giả lập 28 phút với dữ liệu mẫu có sẵn, người dùng sẵn sàng kiểm tra minh chứng và tự sửa tay; chưa chứng minh được khi mệt mỏi lúc khuya trên chính bài mình viết nhiều giờ, họ có thực sự chịu tự gõ theo gợi mở hay sẽ bấm nộp vội / muốn bản sửa nhanh.
3. **Tác động tới chất lượng bài nộp và điểm chấm thật của TA:** Chưa kiểm chứng được việc dùng bản lai này có thực sự giảm lỗi lệch rubric và cải thiện điểm chấm chính thức của TA so với làm thủ công hay không, cũng như liệu học viên mới (ít kinh nghiệm đọc rubric) có đủ tự tin bấm *Bỏ qua* cảnh báo độ tự tin trung bình hay không.
4. **Hiệu ứng thiên lệch người quan sát (Observer Effect):** Việc cả 3 người đều kiểm tra kỹ minh chứng ở B và C có thể một phần đến từ tâm lý đang được theo dõi trong phòng lab, chưa chắc giữ nguyên trong môi trường tự học một mình ở nhà.
