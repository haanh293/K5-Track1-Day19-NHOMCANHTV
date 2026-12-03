# Prototype Feedback Note — Lê Xuân Hạ (`2A202603571`)

- **Họ tên người phỏng vấn:** Lê Xuân Hạ (`2A202603571`)
- **Tester / Bối cảnh:** Trường (`2A202603378` — người đã phỏng vấn ngày 17; bối cảnh gần nhất: _(điền câu trả lời Relevant Context Question)_)
- **Thứ tự trải nghiệm luân phiên:** `B → C → A` _(4 phút / Option · tổng phiên 20 phút)_

---

## 1. Bảng Quan Sát Hành Vi Thực Tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế _(ghi rõ theo từng Option B / C / A — chưa diễn giải)_ |
| :--- | :--- |
| **First Action (Hành động đầu tiên):** Tester bấm vào đâu, nhìn vào đâu đầu tiên? | • **Option B:** Bối cảnh bài nộp chung <br>• **Option C:** Nội dung báo cáo trong README.md <br>• **Option A:** Mở Bảng tự kiểm tra theo Rubric (Không dùng AI) → |
| **Hesitation (Điểm do dự, dừng lại hoặc hiểu sai):** Chỗ nào khiến tester lúng túng hoặc hiểu lầm? _(Ghi cả số lần Help Needed nếu có)_ | • **Option B:** Không click được thanh sidebar <br>• **Option C:** Chưa hiểu được nội dung trong phần Mở xem nhanh nội dung tệp error_log.txt (dữ liệu thực nghiệm mẫu) <br>• **Option A:** Nội dung báo cáo trong README.md |
| **Evidence Checking (Minh chứng được đọc hay bỏ qua):** Tester có kiểm tra nguồn trích dẫn / Mẫu Đạt–Chưa đạt / cảnh báo bất định Mục 2 / `error_log.txt` không? | • **Option B:** Có <br>• **Option C:** Có <br>• **Option A:** Không |
| **Control & Recovery (Cách sửa sai hoặc lấy lại quyền kiểm soát):** Tester dùng nút nào để khắc phục khi thấy kết quả chưa ưng ý _(Edit / Dismiss / Reject / Stop / Undo / Khôi phục `v0` / Thoát nộp bản gốc)_? | • **Option B:** Edit <br>• **Option C:** View <br>• **Option A:** Edit |
| **Selected Option (Phương án được tester lựa chọn):** | Option `C` |
| **Trade-offs (Lý do chọn và sự đánh đổi chấp nhận):** Tester sẵn sàng hy sinh điều gì để chọn phương án này? Muốn tự làm khâu nào, giao AI khâu nào, và còn lấn cấn điểm gì? | Tester chọn **Option C** vì nhanh nhất lúc còn 28 phút và AI tự quét toàn bài ngay khi bấm "Nộp bài" — *"Chọn C vì bấm Nộp là nó tự rà hết giúp mình, không phải ngồi soi từng mục như A với B."* <br>• **Sẵn sàng hy sinh:** quyền kiểm soát từng mục và độ minh bạch 100% (chấp nhận tin gợi ý AI thay vì tự đọc rubric như ở A) để đổi lấy tốc độ; ngầm chấp nhận rủi ro "sửa theo gợi ý" có thể lệch cách chấm của TA. <br>• **Muốn tự làm:** điền số liệu thật vào chỗ trống `[...]` ở Mục 3 (không muốn AI bịa số giúp) và tự quyết Mục 2 viền vàng (AI chưa chắc) — *"Phần số liệu Mục 3 mình muốn tự điền, không muốn AI điền số giùm."* <br>• **Giao cho AI:** quét lỗi quy cách (phát hiện `error_log.txt` sai thư mục → gợi ý chuyển vào `results/`) và soạn sẵn bản sửa nhanh để duyệt. <br>• **Còn lấn cấn:** không chắc ước lượng sơ bộ có phải điểm TA không, và lo lỡ bấm "Áp dụng" máy móc những mục chưa hiểu rõ. |
| **Counter-evidence (Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm):** Có phát hiện nào bất ngờ làm nhóm "vỡ mộng"? | 1. **"Có mẫu Đạt/Chưa đạt là học viên sẽ tự soi được" (Option A) bị bẻ gãy:** tester mở bảng rubric nhưng **Evidence Checking = Không** — bỏ qua hẳn các thẻ Mẫu Đạt/Chưa đạt và chỉ dùng Edit sửa trực tiếp. Nhóm từng cho rằng thiếu ví dụ mẫu là rào cản chính, nhưng khi đưa mẫu vào, người dùng sát deadline vẫn không đọc. <br>2. **"Banner miễn trừ đủ để tester hiểu AI không phải điểm TA" (Option C) chưa trọn:** tester không hỏi về điểm mà lại kẹt ở khâu "Mở xem nhanh `error_log.txt`" — mục nhóm thiết kế để *tự đối chiếu số liệu* hóa ra là điểm gây nhiễu; người dùng cần số liệu được "dịch" sát nghĩa hơn là đọc log thô. <br>3. **"Cổng rà soát sẽ khiến tester chủ động Sửa tay/Bác bỏ" chưa đúng:** ở Option C tester chỉ dùng **View** (xem trước) chứ không dứt khoát Áp dụng / Sửa tay / Bác bỏ — dấu hiệu người dùng có xu hướng "đọc rồi thôi" hơn là ra quyết định ở cổng nộp. <br>4. **Kỳ vọng điều hướng bằng sidebar (Option B):** tester cố bấm thanh sidebar nhưng không click được → chi tiết UI tưởng phụ hóa ra gây kẹt, làm giảm cảm giác "human-in-the-loop" mà nhóm muốn tạo. |

---

## 2. Bóc tách 4 Tầng Tư Duy Sư Phạm (The 4 Cognitive Layers)

1. **OBSERVED (Quan sát khách quan thuần túy):**
   - **Option B:** Tester nhìn vào "Bối cảnh bài nộp chung" (bản nháp + trạng thái "Chưa nộp") trước tiên; cố bấm thanh sidebar nhưng không click được; có mở đọc minh chứng (rubric/trích dẫn); dùng nút "Edit" để tự sửa.
   - **Option C:** Tester đọc "Nội dung báo cáo trong README.md" trước; lấn cấn tại mục "Mở xem nhanh nội dung tệp error_log.txt (dữ liệu thực nghiệm mẫu)"; có mở đọc minh chứng; dùng "View" (xem trước) để kiểm tra.
   - **Option A:** Tester bấm "Mở Bảng tự kiểm tra theo Rubric (Không dùng AI) →" trước; lấn cấn tại "Nội dung báo cáo trong README.md"; KHÔNG mở đọc minh chứng (Mẫu Đạt/Chưa đạt); dùng "Edit" để sửa.
   - **Kết quả chốt:** Tester chọn **Option C**.

2. **INTERPRETED (Diễn giải nhận định của người làm sản phẩm):**
   - Điểm nhìn đầu tiên ở cả B/C/A đều là *nội dung bài làm* (bối cảnh chung / README) trước khi đụng tới cơ chế kiểm tra → tâm lý "trước tiên phải nắm bài mình đang ở trạng thái nào" rồi mới quyết định có tin công cụ hay không.
   - Việc ở Option A bỏ qua thẻ Mẫu Đạt/Chưa đạt và chỉ dùng Edit cho thấy dưới áp lực 28 phút, người dùng ưu tiên "sửa cho xong" hơn là "đọc ví dụ để học" — bảng mẫu chưa đủ lực kéo thu hút sự chú ý.
   - Việc ở Option C lấn cấn ở log thô và chỉ dùng View (không dứt khoát Áp dụng/Sửa tay/Bác bỏ) cho thấy người dùng *thận trọng với AI tự động*: muốn đọc kỹ trước khi giao quyết định, nhưng chưa tự tin ra quyết định cuối.
   - Lựa chọn C phản ánh ưu tiên "tốc độ + quét toàn diện" khi sát hạn, chấp nhận đánh đổi quyền kiểm soát chi tiết.
   - Sidebar không click được ở B làm người dùng mất phương hướng điều hướng, ngầm gửi tín hiệu "thiếu quyền làm chủ" dù B được thiết kế human-in-the-loop.

3. **DECIDED — NEXT CHANGE (Quyết định hành động cụ thể cho vòng sau):**
   - Chọn **Option C làm hướng chính** cho iteration sau (được tester chọn), nhưng sửa các điểm còn lấn cấn:
     - **"Dịch" dữ liệu log:** thay vì bắt đọc log thô, highlight/nối số liệu từ `error_log.txt` thẳng vào chỗ trống `[...]` ở Mục 3 kèm caption "dùng số liệu này để điền".
     - **Cảnh báo rõ hơn "không phải điểm TA":** đặt lại banner miễn trừ nổi bật + thêm dòng "điểm chính thức do TA chấm" vì tester còn lấn cấn.
     - **Chặn "Áp dụng" mù:** khi mục còn chỗ trống `[...]`, đổi màu/vô hiệu nút "Áp dụng" và buộc mở "Sửa tay" để điền số liệu thật.
     - **Ghép câu hỏi gợi mở của Option B vào Option C:** thêm 1–2 câu "vì sao nên sửa" để tránh sửa đối phó, giữ lại tính giáo dục.
     - **Bỏ/hiệu chỉnh sidebar ở B** (hoặc làm nó click được) nếu còn giữ B trong bộ so sánh.

4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh):**
   - Chỉ mới 1 tester (Trường) trong 1 phiên → chưa thể khẳng định xu hướng "chọn C", "bỏ qua Mẫu Đạt/Chưa đạt" hay "chỉ dùng View" là phổ quát.
   - Chưa chứng minh được tester có thực sự phân biệt "ước lượng sơ bộ ≠ điểm TA" hay chỉ vì đang bị quan sát nên thận trọng (thiên lệch người quan sát).
   - Chưa có dữ liệu về việc dưới áp lực 28 phút người dùng có chịu dừng lại "Sửa tay" điền số liệu thật hay sẽ chấp nhận chỗ trống `[...]` để kịp giờ.
   - Chưa rõ việc "View mà không sửa" ở C có dẫn đến bài nộp kém chất lượng hơn so với A/B hay không.
