# Prototype Feedback Note — Nguyễn Hà Anh (`2A202603605`)

- **Họ tên người phỏng vấn:** Nguyễn Hà Anh (`2A202603605`)
- **Tester / Bối cảnh:** Thái (`2A202603927` — câu trả lời Relevant Context Question chưa được ghi lại; prototype đặt trong bối cảnh còn 28 phút tới hạn nộp bài Lab 04.)
- **Thứ tự trải nghiệm luân phiên:** `A → B → C` *(4 phút / Option · tổng phiên 20 phút)*

---

## 1. Bảng Quan Sát Hành Vi Thực Tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế *(ghi rõ theo từng Option A / B / C — chưa diễn giải)* |
| :--- | :--- |
| **First Action (Hành động đầu tiên):** Tester bấm vào đâu, nhìn vào đâu đầu tiên? | • **Option A: bấm vào "Mở Bảng tự kiểm tra theo Rubric (không dùng AI)" đầu tiên, nhìn vào "Trạng thái nộp bài" đầu tiên** <br>• **Option B: bấm vào "Vào không gian rà soát có Trợ lý soi theo yêu cầu" đầu tiên, nhìn vào "Vào không gian rà soát có Trợ lý soi theo yêu cầu" đầu tiên** <br>• **Option C: bấm vào "Nộp bài" đầu tiên, nhìn vào dòng chữ bên dưới nút "Nộp bài" đầu tiên** |
| **Hesitation (Điểm do dự, dừng lại hoặc hiểu sai):** Chỗ nào khiến tester lúng túng hoặc hiểu lầm? *(Ghi cả số lần Help Needed nếu có)* | • **Option A: Bảng tự đối chiếu Rubric** <br>• **Option B: Cấu trúc thư mục nộp bài** <br>• **Option C: Ước lượng sơ bộ toàn bài** |
| **Evidence Checking (Minh chứng được đọc hay bỏ qua):** Tester có kiểm tra nguồn trích dẫn / Mẫu Đạt–Chưa đạt / cảnh báo bất định Mục 2 / `error_log.txt` không? | • **Option A: kiểm tra error_log.txt** <br>• **Option B: kiểm tra cả 3** <br>• **Option C: kiểm tra cả 3** |
| **Control & Recovery (Cách sửa sai hoặc lấy lại quyền kiểm soát):** Tester dùng nút nào để khắc phục khi thấy kết quả chưa ưng ý *(Edit / Dismiss / Reject / Stop / Undo / Khôi phục `v0` / Thoát nộp bản gốc)*? | • **Option A: Dismiss** <br>• **Option B: Khôi phục v0** <br>• **Option C: Edit** |
| **Selected Option (Phương án được tester lựa chọn):** | Option `[A]` |
| **Trade-offs (Lý do chọn và sự đánh đổi chấp nhận):** Tester sẵn sàng hy sinh điều gì để chọn phương án này? Muốn tự làm khâu nào, giao AI khâu nào, và còn lấn cấn điểm gì? | Uu tiên tự đối chiếu và kiểm soát việc sửa bài hơn tốc độ/gợi ý từ AI |
| **Counter-evidence (Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm):** Có phát hiện nào bất ngờ làm nhóm "vỡ mộng"? | Nhìn trạng thái nộp trước và do dự ở bảng đối chiếu Rubric. |

---

## 2. Bóc tách 4 Tầng Tư Duy Sư Phạm (The 4 Cognitive Layers)

1. **OBSERVED (Quan sát khách quan thuần túy):**
   - Mở bảng tự kiểm tra, nhìn trạng thái nộp trước, do dự ở bảng Rubric, kiểm tra `error_log.txt`, dùng Dismiss và chọn A.
2. **INTERPRETED (Diễn giải nhận định của người làm sản phẩm):**
   - Muốn nắm trạng thái trước khi rà soát; điểm do dự cho thấy bảng Rubric cần được kiểm chứng về độ rõ ràng.
3. **DECIDED — NEXT CHANGE (Quyết định hành động cụ thể cho vòng sau):**
   - Lượt sau, hỏi điểm vướng ở bảng Rubric và kiểm tra việc đọc mẫu/chuyển log. Chỉ làm rõ nhãn hoặc hướng dẫn nếu vấn đề được xác nhận.
4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh):**
   - Một lượt thử chưa đủ để kết luận A phù hợp với đa số.