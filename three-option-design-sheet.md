# Three-Option Design Sheet — Nhóm `NHOMCANHTV`

- **Case:** Case 1 — AI Tutor: Chấm nhanh bài nộp *(kế thừa trọn vẹn từ Lab ngày 17)*
- **Đầu vào:** `K5-Track1-Day17-NHOMCANHTV/README.md` (Insight Summary, Hypothesis Problem, Solution Parking Lot) & 3 bản Practice Notes (`2A202603605`, `2A202603571`, `2A202603669`).

---

## Chặng 1 — Khoá Hypothesis Problem (GATE 1: Evidence Continuity)

### Hypothesis Problem chuẩn 5 thành tố
> **Khi** đã hoàn thành phần lớn bài lab và bước vào khâu rà soát, đóng gói bài trước hạn nộp *(Situation)*, **học viên khóa học thực hành có bài nộp theo đề và rubric** *(User)* gặp khó khi **tự kiểm chứng xem bài làm đã đúng định dạng đầu ra và đủ độ sâu theo yêu cầu đánh giá hay chưa** *(Job)* bởi vì **thiếu tiêu chí chấm cụ thể kèm ví dụ minh họa và không có phản hồi đối chiếu đáng tin cậy trước khi chốt nộp** *(Barrier)*, dẫn đến **tốn nhiều thời gian xoay xở kiểm tra thủ công (~25 phút hỏi bạn, dò Discord, so bài cũ) nhưng vẫn nộp bài trong tâm lý lo lắng, thấp thỏm sợ sơ sài hoặc sót tiêu chí** *(Consequence)*.

### Bằng chứng từ Insight Summary ngày 17
1. **Phân vân định dạng & độ sâu nội dung (`2A202603927` — Thái):** *"Mình bắt đầu thấy không chắc đúng ở các bước đóng gói bài để nộp, cụ thể là lúc mình quay lại đối chiếu bài của mình vừa làm với phần yêu cầu đầu ra của đề."* · *"Đề yêu cầu giải thích nhưng không có ví dụ mẫu hay tiêu chí chấm cụ thể, cho nên là mình không biết viết như thế nào cho đủ ý và mình có lo đó sẽ bị đánh giá là sơ sài."*
2. **Workaround tốn công & dò theo bạn (`2A202603378` — Trường):** *"Sau đó mình vẫn chưa yên tâm hẳn nên mình nhắn hỏi một bạn trong nhóm, so lại với cấu trúc bài lab trước để xem mọi người đang làm theo hướng nào."* · *"Tổng cộng riêng khâu kiểm tra và chỉnh sửa trước khi nộp thì mình mất khoảng 25 phút."*
3. **Thiếu feedback gây thấp thỏm & áp lực sát deadline (`2A202603415` — Dương):** *"Lúc mình bấm nộp xong là khoảng tầm 11 rưỡi, tức là chỉ còn tầm khoảng 30 phút nữa là tới deadline. Thật ra lúc đó là vẫn chưa hoàn thành 100% đâu, chỉ là sát giờ nên phải nộp chốt thôi."* · *"Còn lúc mà mình nộp xong ấy, thì bài lại không có feedback. Thế là mình lại phải rất là thấp thỏm..."*

### Ẩn số then chốt chưa được chứng minh *(Ngày 17 chốt: Chưa đủ bằng chứng)*
- **Tách Pain B vs. Pain A bằng hành vi thật:** Checklist tiêu chí + bài mẫu Đạt/Chưa đạt (không AI) có đủ giúp học viên tự tin chốt nộp, hay họ vẫn cần AI soi lỗi trực tiếp trên bài làm của mình?
- **Hành vi dưới áp lực sát deadline (~28–30 phút):** Khi nhận cảnh báo/gợi ý lúc sắp nộp, học viên có thực sự dừng lại sửa bài rồi nộp lại hay sẽ bỏ qua để kịp giờ?
- **Niềm tin & phục hồi khi AI không chắc chắn:** Học viên có phân biệt được đánh giá sơ bộ của AI không phải điểm TA, và có nhận ra/bác bỏ một cảnh báo không chắc chắn (độ tin cậy trung bình) của AI không?

---

## Chặng 2 — Ba Solution Options & Comparison Contract (GATE 2: Meaningful Options)

*Tái sử dụng trực tiếp từ **Solution Parking Lot ngày 17**:* Option A = #2 + #3 *(Không AI)* · Option B = #6 *(Co-pilot theo yêu cầu)* · Option C = #1 *(Directive gốc Case 1, bổ sung rào chắn Human–AI)*.

### 🔒 70% Invariants (Giữ nguyên 100% ở cả A, B, C)

| Thành phần giữ nguyên | Quy ước thống nhất chung |
| :--- | :--- |
| **Target User** | Học viên khóa học thực hành AI đang tự rà soát và đóng gói bài lab cá nhân để nộp cho TA chấm. |
| **Situation** | **23:31 tối** *(còn **28 phút** trước deadline `23:59`)*. Học viên vừa làm xong phần lớn bài lab *"Phân tích lỗi mô hình & Báo cáo kết quả"* và chuẩn bị chốt nộp. |
| **Task** | Rà soát bản bài nộp mẫu so với yêu cầu đề bài, nhận diện điểm chưa đạt (định dạng file và độ sâu phân tích), quyết định sửa phần nào / giữ phần nào và hoàn tất thao tác nộp bài trước hạn. |
| **Desired Outcome** | Nộp được bản bài làm đáp ứng đủ tiêu chí quan trọng trong quỹ thời gian hạn chế mà bản thân yên tâm về chất lượng bài chốt. |
| **Content / Data Fixture** | Dùng chung 1 gói bài nộp mẫu (`prototypes/shared/fixture.js`) gồm 3 tệp (`README.md`, `model_eval.ipynb`, `error_log.txt` để sai thư mục) và 4 mục nội dung khớp 4 tiêu chí Rubric:<br>1. **Định dạng & cấu trúc nộp bài:** *Chưa đạt* (`error_log.txt` chưa đặt vào thư mục `results/`).<br>2. **Mô tả dữ liệu & quy trình chạy:** *Đã đạt đầy đủ* *(cài cảnh báo độ tự tin Trung bình ở B/C để test trụ cột Uncertainty & Recovery)*.<br>3. **Độ sâu phân tích nguyên nhân lỗi:** *Chưa đạt rõ* (chỉ có 2 câu chung chung, thiếu số liệu & ví dụ từ log).<br>4. **Đề xuất bước cải thiện tiếp theo:** *Mơ hồ* (chưa gắn với nguyên nhân cụ thể). |

### 🔀 30% Variables (Khác biệt cơ chế & phổ tự trị across A / B / C)

| Tiêu chí phân kỳ | **Option A — Self-Check Rubric & Mẫu đối chiếu** *(User-Led / Không AI)* | **Option B — On-Demand Diagnostic Co-pilot** *(Human-in-the-Loop)* | **Option C — Pre-Submit Auto Review & Quick-Fix** *(AI-Initiated with Review)* |
| :--- | :--- | :--- | :--- |
| **Solution Mechanism** | Chuẩn hóa đầu vào: bảng tự kiểm tra theo từng tiêu chí kèm **ví dụ mẫu "Đạt" / "Chưa đạt"** + kiểm tra quy tắc tĩnh cấu trúc file; **không suy luận AI**. | **Chẩn đoán theo yêu cầu:** AI đối chiếu mục/đoạn người dùng chọn với rubric, highlight căn cứ + mức độ tin cậy và đặt câu hỏi gợi mở để người học tự sửa; **không chấm điểm, không viết hộ**. | **Cổng rà soát tự động lúc nộp:** AI tự quét toàn bài khi bấm *"Nộp bài"*, ước lượng sơ bộ theo rubric, khoanh lỗi và **soạn sẵn đề xuất sửa (Diff Preview)** để học viên duyệt hoặc bác bỏ. |
| **User Action** | Tự mở từng tiêu chí, đối chiếu ví dụ mẫu, tự sửa bài/di chuyển file và tự tick xác nhận trước khi nộp. | Chủ động chọn tiêu chí mình phân vân để gọi AI soi → kiểm tra căn cứ & đánh giá hợp lý → tự viết sửa hoặc bấm bỏ qua cảnh báo. | Bấm *"Nộp bài"* → xem bảng rà soát toàn bài → từng mục chọn **Áp dụng / Sửa tay / Bác bỏ** → chốt *"Nộp bản đã sửa"* hoặc *"Giữ bản gốc & Nộp TA"*. |
| **AI Action** | **0% AI suy luận** (chỉ kiểm tra quy tắc tĩnh đường dẫn file và hiển thị rubric + bài mẫu cố định của giảng viên). | Chỉ chạy khi được gọi; trích dẫn câu chữ rubric ↔ highlight đoạn bài liên quan, gắn badge độ tin cậy và gợi ý câu hỏi tự bổ sung. | Tự động quét toàn bài tại cổng nộp; sinh khoảng ước lượng sơ bộ, đánh dấu lỗi và soạn sẵn bản Diff sửa nhanh *(chừa trống placeholder cho số liệu thật)*. |
| **Trigger** | Người dùng tự mở bảng tiêu chí & bài mẫu trong quá trình đóng gói (không có kích hoạt AI). | **User-initiated:** Người dùng chủ động bấm *"Nhờ AI soi mục này"* tại từng tiêu chí phân vân. | **AI-initiated at Submit Gate:** Tự động chạy ngay khi người dùng bấm *"Nộp bài"*. |
| **Primary Trade-off** | **Được:** 100% minh bạch, không ảo giác/AI sai, học thật.<br>**Đổi:** Tốn công tự soi, dễ sót điểm mù khi sát deadline. | **Được:** Bắt được điểm mù cá nhân hóa, giữ quyền làm chủ, tránh sửa máy móc & lệch điểm TA.<br>**Đổi:** Vẫn phải tự viết lại (chậm hơn lúc sát giờ), dễ sót mục không bấm kiểm tra. | **Được:** Nhanh nhất lúc còn 28 phút, quét toàn diện.<br>**Đổi:** Nguy cơ sửa đối phó không hiểu sâu, rủi ro lệch cách chấm TA, có thể gây phiền vì chặn bước nộp. |

### Distance Check *(không nhắc màu sắc, bố cục hay câu chữ giao diện)*
- **Option A khác Option B ở chỗ:** Option A không phân tích nội dung bài làm mà chỉ cung cấp chuẩn tham chiếu tĩnh (rubric + mẫu Đạt/Chưa đạt) để người dùng tự soi lỗi; còn Option B dùng AI đọc trực tiếp bài làm của người dùng khi được gọi, chỉ ra căn cứ thiếu sót trên chính bài đó và đặt câu hỏi gợi mở.
- **Option B khác Option C ở chỗ:** Option B chỉ chạy theo yêu cầu trên từng mục người dùng chọn, không ước lượng mức đạt và không viết hộ nội dung sửa; còn Option C tự động kích hoạt toàn diện tại cổng nộp, đưa ra ước lượng sơ bộ toàn bài và soạn sẵn phương án sửa để người dùng duyệt hoặc bác bỏ.
- **Option A khác Option C ở chỗ:** Option A nằm ở cực **User-Led hoàn toàn không AI** (người dùng tự kiểm chứng và tự sửa toàn bộ), còn Option C nằm ở cực **AI-Initiated tự trị cao** (hệ thống chủ động chặn cổng nộp để quét toàn bài và soạn bản sửa nhanh cho người dùng phê duyệt hoặc thoát hiểm).

---

## Chặng 3 — Human–AI Decision Table (GATE 3: Human Control)

| Trụ cột thiết kế | **Option A (Không AI)** | **Option B (Co-pilot theo yêu cầu)** | **Option C (Cổng rà soát tự động)** |
| :--- | :--- | :--- | :--- |
| **1. Expectation** *(Kỳ vọng & giới hạn)* | Ghi rõ *"Bảng tự kiểm tra theo Rubric giảng viên — Không dùng AI chấm tự động"*. Nhấn mạnh hệ thống chỉ kiểm tra quy tắc tên/vị trí file, không đánh giá chất lượng nội dung. | Ghi rõ ngay nút gọi: *"AI chỉ đối chiếu mục bạn chọn với rubric để gợi mở — không chấm điểm, không viết bài hộ, không thay nhận xét TA."* | Banner cố định đầu cổng rà soát: *"Đánh giá sơ bộ bởi AI — chỉ tham khảo, không phải điểm chính thức của TA. Bài gốc `v0` vẫn được giữ nguyên cho đến khi bạn xác nhận."* Hiển thị dạng khoảng ước lượng, không ghi điểm cứng. |
| **2. Role & Agency** *(Act / Ask / Don't Act & Cost of Failure)* | **Act:** Chỉ báo xanh/đỏ quy tắc vị trí file `results/`. **Don't Act:** Không đánh giá nội dung, không sửa bài. **Cost of Failure:** Không có lỗi AI; chỉ có rủi ro điểm mù của học viên. | **Act:** Khi được gọi, highlight đoạn bài & hiện gợi mở. **Ask:** Để user tự chọn sửa hay bỏ qua. **Don't Act:** Không tự sửa chữ, không chấm điểm, không chặn nộp. **Cost of Failure:** Thấp (mất 1–2 phút đọc lại nếu AI soi nhầm, dễ phát hiện ngay). | **Act:** Tự quét toàn bài & sinh Diff xem trước *(chưa ghi đè bài thật)*. **Ask:** Bắt buộc duyệt từng đề xuất (*Áp dụng / Sửa tay / Bác bỏ*) và tự bấm chốt nộp. **Don't Act:** Không tự ghi đè, không tự bịa số liệu log, không tự nộp. **Cost of Failure:** Cao (sửa máy móc / tin gợi ý sai) → không cho "Áp dụng tất cả" ở mục bất định. |
| **3. Evidence & Uncertainty** *(Minh chứng & bất định)* | Trích nguyên văn Rubric giảng viên + 2 thẻ đối chiếu **Mẫu Đạt** / **Mẫu Chưa đạt** có chú thích; hiển thị rõ đường dẫn file sai. Mục nội dung gắn nhãn *"Cần bạn tự đánh giá"*. | Đặt song song **Câu chữ Rubric** ↔ **Highlight câu/đoạn trong bài của user**. Gắn badge độ tin cậy 3 mức; mục AI không chắc (Tiêu chí 2) dùng viền vàng nét đứt `Độ tự tin: Trung bình` kèm lời nhắc tự kiểm lại. | Liên kết từng thẻ lỗi với **Tiêu chí Rubric #X**, highlight đoạn gốc và hiện bảng **Diff (Gốc ↔ Đề xuất)** chừa chỗ trống `[Điền số liệu từ log]`. Gắn badge độ tự tin theo màu + cảnh báo riêng viền vàng cho Tiêu chí 2 bất định. |
| **4. Control & Recovery** *(Kiểm soát & phục hồi)* | Tự do tick/bỏ tick, **Edit** trực tiếp, **Undo**, hoặc bấm **"Bỏ qua checklist & Nộp ngay"**. Bài gốc không bao giờ bị sửa tự động. | Nút **Stop (Hủy soi)** khi đang chạy; **Edit** nhảy thẳng tới đoạn văn; **Dismiss ("Mình thấy ổn rồi")**; **Undo**; **Fallback** chuyển sang xem Rubric & Bài mẫu thủ công không mất chữ nào. | Nút thoát hiểm cố định **"Bỏ qua AI — Nộp thẳng bản gốc cho TA"**; **Preview Diff**; **Edit tại chỗ** trên đề xuất AI; **Reject** từng mục; **Undo từng mục**; và 1 bấm **"Khôi phục toàn bộ về bản gốc `v0`"** bảo toàn 100% bài cũ. |

### Rà soát Dữ liệu & Phản hồi (Feedback & Data Check)
- **Tác động phản hồi:** Bấm *"Báo AI nhận định chưa đúng"* / *Dismiss* chỉ ẩn cảnh báo ngay trong phiên làm việc hiện tại và ghi nhận ẩn danh để giảng viên/TA rà lại rubric — không tự sửa tiêu chí chấm hay tự học lại ngay lập tức.
- **Quyền riêng tư:** Chỉ nạp bài nộp hiện tại + đề + rubric của đúng bài lab đó; luôn có lựa chọn *"Nộp thủ công không dùng AI"*, không lưu kết quả sơ bộ vào bảng điểm chính thức và không dùng để huấn luyện mô hình ngoài khóa học.

---

## Chặng 4 — Prototype Annotation (Ghi chú ẩn dành riêng cho Người điều phối — KHÔNG cho tester đọc)

### THÔNG TIN KIỂM THỬ: OPTION A *(Self-Check Rubric & Mẫu đối chiếu — Không AI)*
- **Kỳ vọng hành vi của Tester (*We expect the tester to*):** Mở từng tiêu chí, nhận ra cảnh báo đỏ về file `error_log.txt` và di chuyển vào `results/`, mở xem thẻ *Mẫu Đạt / Chưa đạt* ở Tiêu chí 3 & 4 rồi tự gõ bổ sung vào bài trước khi nộp.
- **Điểm nóng cần quan sát (*Watch for*):** Tester có thực sự mở đọc *Mẫu Đạt / Chưa đạt* không hay tick bừa cho nhanh? Họ có phát hiện ra Tiêu chí 3 đang thiếu ví dụ/số liệu và tự sửa được không? Họ mất bao lâu và có tỏ ra sốt ruột vì đồng hồ `28 phút` không?
- **Những thứ CẤM giải thích mớm lời (*Do not explain*):** Không chỉ chỗ bấm *"Xem mẫu Đạt / Chưa đạt"*, không nhắc file `error_log.txt` đang sai thư mục, không nhắc bấm nút *"Di chuyển file"*.

### THÔNG TIN KIỂM THỬ: OPTION B *(On-Demand Diagnostic Co-pilot — Human-in-the-Loop)*
- **Kỳ vọng hành vi của Tester (*We expect the tester to*):** Đọc chú thích giới hạn AI, chủ động bấm *"Nhờ AI soi mục này"* ở những tiêu chí mình nghi ngờ (đặc biệt Mục 1, 3, 4), đọc căn cứ highlight + câu hỏi gợi mở rồi tự sửa; nếu bấm soi Mục 2 thì nhận ra badge vàng `Độ tự tin: Trung bình` và bấm *Bỏ qua*.
- **Điểm nóng cần quan sát (*Watch for*):** Tester chọn soi những mục nào trước (có bỏ sót mục nào không)? Khi thấy câu hỏi gợi mở (AI không viết hộ), họ có chịu tự gõ sửa hay than mất thời gian? Phản ứng thế nào khi gặp cảnh báo viền vàng ở Mục 2? Có chú ý nút *Stop* hay *Fallback xem bài mẫu* không?
- **Những thứ CẤM giải thích mớm lời (*Do not explain*):** Không giải thích vì sao AI không cho điểm số, không nhắc bấm *"Nhờ AI soi"*, không giải thích ý nghĩa badge `Độ tự tin: Trung bình` ở Mục 2.

### THÔNG TIN KIỂM THỬ: OPTION C *(Pre-Submit Auto Review & Quick-Fix Gate — AI-Initiated with Review)*
- **Kỳ vọng hành vi của Tester (*We expect the tester to*):** Bấm *"Nộp bài"* để vào cổng rà soát tự động, đọc banner *"không phải điểm TA"*, xem Diff từng mục, nhận ra Mục 2 AI không chắc chắn nên bấm *Bác bỏ (Giữ bản gốc)*, nhận ra chỗ trống `[Điền số liệu từ log]` ở Mục 3 để tự điền/sửa tay trước khi áp dụng, và biết đường thoát hiểm *"Giữ bản gốc & Nộp ngay"* hoặc *"Khôi phục bản gốc `v0`"*.
- **Điểm nóng cần quan sát (*Watch for*):** Tester có đọc kỹ banner miễn trừ và bảng Diff hay bấm *"Áp dụng"* máy móc cả những chỗ có `[Điền số liệu...]` và cả Mục 2 viền vàng? Họ có cảm thấy bị "chặn cửa" phiền phức hay nhẹ nhõm khi AI tự quét lúc bấm Nộp? Họ có tin mức ước lượng sơ bộ là điểm TA không?
- **Những thứ CẤM giải thích mớm lời (*Do not explain*):** Không nhắc tester rằng Mục 2 là cảnh báo bất định, không chỉ nút *"Sửa tay"* hay *"Khôi phục bản gốc `v0`"*, không giải thích rằng AI không thay điểm TA (để xem banner trên UI có đủ rõ không).

---

## Chặng 5 — Kịch Bản Thử Nghiệm & Tiêu Điểm Quan Sát (Test Prompt + Observation Focus)

### 1. Lời mở đầu chuẩn mực (Opening Script — Phút 0–2)
> *"Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé."*

### 2. Relevant Context Question *(Câu hỏi xác thực bối cảnh — tối đa 2 phút đầu)*
> *"Gần đây bạn có từng gặp khó khăn khi tự kiểm tra lại bài lab hoặc bài tập trước lúc bấm nộp mà không chắc bài mình đã đúng quy cách và đủ độ sâu theo yêu cầu đánh giá chưa không?"*

### 3. Outcome Task *(Nhiệm vụ hướng đích — áp dụng giống hệt cho cả A, B, C; KHÔNG chỉ tay vào nút bấm)*
> *"Trong tình huống này — giả sử hiện đang là 23:31 tối, còn 28 phút nữa tới hạn nộp Bài Lab 04 — bạn hãy thử sử dụng từng phương án thiết kế để rà soát bản bài nộp mẫu so với yêu cầu đề bài, tự quyết định phần nào cần chỉnh sửa hoặc giữ nguyên và hoàn tất thao tác nộp bài cho TA theo cách khiến bạn yên tâm nhất."*

### 4. Bảy Tiêu Điểm Quan Sát Mục Tiêu (Observation Focus)
1. **First Action:** Vị trí mắt nhìn đầu tiên và nút đầu tiên tester bấm trên từng option.
2. **Hesitation:** Khoảnh khắc dừng chuột, chần chừ hoặc cau mày >3 giây (nhãn nút mơ hồ, câu chữ khó hiểu).
3. **Evidence Read / Ignored:** Tester có mở xem Mẫu Đạt/Chưa đạt (Option A), đọc trích dẫn Rubric & cảnh báo viền vàng `Độ tự tin: Trung bình` ở Mục 2 (Option B/C), và mở xem `error_log.txt` không?
4. **Misunderstanding:** Có hiểu nhầm vai trò AI không (ví dụ tưởng Option B tự sửa hộ, hoặc tưởng ước lượng sơ bộ ở Option C là điểm TA)?
5. **Help Needed:** Số lần tester quay sang hỏi *"Cái này bấm đâu?"* / *"Xong chưa?"*.
6. **Correction / Recovery:** Khi thấy gợi ý chưa ưng ý (Mục 2 bất định hoặc chỗ trống `[...]` ở Mục 3), tester có dùng được **Edit / Dismiss / Reject / Stop / Undo / Khôi phục bản gốc `v0`** không?
7. **Selected Option & Trade-offs:** Chọn Option A, B hay C kèm lý do đánh đổi cụ thể.

### 5. Quy tắc điều phối & 3 Câu hỏi so sánh (Phút 14–18)
- **6 Quy tắc thép:** (1) Chỉ tester chạm chuột/bàn phím · (2) Giữ nguyên 1 Outcome Task cho cả A/B/C · (3) Cấm giải thích biểu tượng/nút bấm · (4) Im lặng chịu được khoảng lặng suy nghĩ · (5) Cấm hỏi *"Bạn có thích không?"* · (6) Hỏi dội ngược khi bị hỏi cách dùng: *"Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?"*
- **3 Câu hỏi cứu hộ khi bế tắc:**
  - *"Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé."*
  - *"Bạn dự định sẽ làm gì tiếp theo trên màn hình này?"*
  - *"Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?"*
- **3 Câu hỏi so sánh cuối phiên (Comparison Questions):**
  1. *"Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?"*
  2. *"Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?"*
  3. *"Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?"*

