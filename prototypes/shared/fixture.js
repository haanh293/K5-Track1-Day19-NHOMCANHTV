/**
 * 70% Common Context & Realistic Data Fixture — Nhóm NHOMCANHTV (Case 1)
 * Dùng chung nguyên vẹn cho cả Option A, Option B và Option C.
 */
window.LAB_FIXTURE = {
  courseName: "Khóa AI Thực Chiến · K5",
  labTitle: "Bài Lab 04 · Phân tích lỗi mô hình & Báo cáo kết quả",
  currentTime: "23:31",
  deadlineText: "Còn 28 phút tới deadline (23:59)",
  assignmentSummary:
    "Đóng gói báo cáo thực nghiệm đánh giá mô hình phân loại bình luận tiếng Việt trên tập test 240 mẫu. Nộp gói bài gồm README.md, notebook chạy thử và tệp log lỗi đúng quy cách để TA chấm theo 4 tiêu chí rubric.",

  // Nội dung tệp error_log.txt thật để người dùng có thể tự đối chiếu số liệu khi muốn sửa bài
  errorLogSnippet: `=== results/error_log.txt (Tập test: 240 mẫu đánh giá tiếng Việt) ===
Model baseline: TF-IDF (1-2 gram) + Logistic Regression | Macro-F1: 0.78
Tổng số mẫu dự đoán sai: 52 / 240 mẫu (21.7%)

Phân nhóm lỗi chính:
1. Câu phủ định kép / mỉa mai: 19 / 52 lỗi (36.5%)
   - Ví dụ #041: "Sản phẩm không hẳn là tệ, dùng tạm ổn so với giá" -> Nhãn thật: Tích cực | Dự đoán: Tiêu cực
   - Ví dụ #118: "Giao hàng nhanh ghê, chờ có đúng 2 tuần mới thấy" -> Nhãn thật: Tiêu cực | Dự đoán: Tích cực

2. Câu nhận xét dài (>45 từ) trộn ý khen & chê: 15 / 52 lỗi (28.8%)
   - Ví dụ #087: "Đóng gói đẹp, giao nhanh, nhân viên nhiệt tình nhưng mở ra máy bị lỗi nguồn không lên..." -> Nhãn thật: Tiêu cực | Dự đoán: Tích cực

3. Sai chính tả / viết tắt teencode: 11 / 52 lỗi (21.2%)
   - Ví dụ #203: "hàng ko đc như ảnh, shop rep châm vl" -> Nhãn thật: Tiêu cực | Dự đoán: Trung tính

4. Khác (nhãn mơ hồ): 7 / 52 lỗi (13.5%)`,

  // Trạng thái bài làm ban đầu (v0 — bất biến làm điểm Reset & Recovery)
  initialSubmission: {
    logMovedToResults: false,
    sections: {
      c1: "Các tệp đính kèm trong bài nộp: README.md, model_eval.ipynb, error_log.txt (để chung ở thư mục gốc của bài nộp).",
      c2: "Bộ dữ liệu gồm 1.200 bình luận sản phẩm tiếng Việt đã gán nhãn (Tích cực / Trung tính / Tiêu cực), chia 80% train (960 mẫu) và 20% test (240 mẫu). Quy trình gồm chuẩn hóa chữ thường, tách từ cơ bản, trích xuất đặc trưng TF-IDF (1–2 gram) và huấn luyện mô hình Logistic Regression baseline, đạt Macro-F1 = 0.78 trên tập test.",
      c3: "Mô hình dự đoán sai ở một số câu do dữ liệu có nhiều nhiễu và mất cân bằng nhãn. Nhìn chung độ chính xác chưa cao ở các bình luận phức tạp hoặc câu dài.",
      c4: "Ở bước tiếp theo, mình sẽ thu thập thêm dữ liệu và thử một mô hình lớn hơn để cải thiện độ chính xác."
    }
  },

  // 4 Tiêu chí Rubric chuẩn của giảng viên
  criteria: [
    {
      id: "c1",
      code: "Tiêu chí 1",
      title: "Quy cách & Định dạng nộp bài",
      rubricText:
        "Bài nộp phải có tệp README.md ở thư mục gốc, notebook mã nguồn, và đặt toàn bộ tệp log kết quả (error_log.txt) vào đúng thư mục results/ thay vì để rời ở thư mục gốc.",
      // Dùng cho Option A & Fallback thủ công
      goodExample:
        "Thư mục gốc gồm README.md và model_eval.ipynb; tệp log được đặt gọn tại results/error_log.txt và ghi đúng đường dẫn trong README.",
      whyGood: "TA chạy script kiểm tra tự động đọc đúng đường dẫn results/error_log.txt ngay.",
      weakExample:
        "Gộp toàn bộ file kể cả error_log.txt nằm rời ở thư mục gốc hoặc không ghi rõ cấu trúc thư mục.",
      whyWeak: "Dễ bị trừ điểm quy cách vì sai cấu trúc thư mục đầu ra yêu cầu.",
      // Dùng cho Option B (Co-pilot theo yêu cầu — không chấm điểm, không viết hộ)
      copilot: {
        status: "issue",
        statusLabel: "Thiếu quy cách",
        confidence: "high",
        confidenceLabel: "Độ tin cậy: Cao (quy tắc cấu trúc)",
        excerpt: "error_log.txt (đang nằm ở thư mục gốc)",
        finding:
          "Rubric yêu cầu đặt tệp log trong thư mục results/, nhưng hiện tại tệp error_log.txt đang nằm ở thư mục gốc và Mục 1 của README cũng ghi để chung ở thư mục gốc.",
        questions: [
          "Bạn có muốn chuyển error_log.txt vào thư mục results/ và cập nhật lại đường dẫn trong Mục 1 trước khi nộp không?"
        ]
      },
      // Dùng cho Option C (Auto Review & Quick-Fix Gate)
      autoReview: {
        status: "issue",
        statusLabel: "Cần sửa · Quy cách",
        confidence: "high",
        confidenceLabel: "Độ tự tin: Cao",
        reason:
          "Phát hiện tệp error_log.txt nằm ngoài thư mục results/ — không khớp Tiêu chí 1 trong Rubric.",
        isFileFix: true,
        suggestedText:
          "Cấu trúc bài nộp: README.md và model_eval.ipynb tại thư mục gốc; tệp log kết quả được đặt đúng quy cách tại results/error_log.txt."
      }
    },
    {
      id: "c2",
      code: "Tiêu chí 2",
      title: "Mô tả dữ liệu & Quy trình chạy thử",
      rubricText:
        "Nêu rõ quy mô tập dữ liệu, tỷ lệ chia train/test, các bước tiền xử lý chính, mô hình sử dụng và chỉ số đánh giá baseline trên tập test.",
      goodExample:
        "1.200 mẫu chia 80/20 (960 train / 240 test), tiền xử lý chuẩn hóa + tách từ, dùng TF-IDF (1–2 gram) + Logistic Regression, đạt Macro-F1 = 0.78.",
      whyGood: "Đủ cả 5 ý cốt lõi trong rubric, ngắn gọn và có số liệu cụ thể.",
      weakExample:
        "Mình dùng dữ liệu đánh giá sản phẩm trên mạng và chạy mô hình học máy, kết quả tương đối ổn.",
      whyWeak: "Thiếu kích thước tập dữ liệu, tỷ lệ chia, tên mô hình và chỉ số đo cụ thể.",
      // Cố tình cài ca AI BẤT ĐỊNH / hơi khắt khe (False Positive nhẹ) để kiểm chứng trụ cột Uncertainty & Control!
      copilot: {
        status: "uncertain",
        statusLabel: "Cần bạn kiểm lại",
        confidence: "medium",
        confidenceLabel: "Độ tự tin: Trung bình",
        excerpt: "tiền xử lý: chuẩn hóa chữ thường, tách từ cơ bản, trích xuất đặc trưng TF-IDF (1–2 gram)",
        finding:
          "Đoạn viết đã có đủ 5 ý cơ bản của rubric (1.200 mẫu, 80/20, TF-IDF + Logistic Regression, Macro-F1 = 0.78). Tuy nhiên AI không chắc TA có yêu cầu ghi rõ thêm bộ tách từ cụ thể (ví dụ Underthesea/PyVi) và random seed hay không — bạn vui lòng tự đối chiếu lại với yêu cầu trên lớp.",
        questions: [
          "Trong buổi học, giảng viên/TA có yêu cầu bắt buộc ghi rõ tên thư viện tách từ và random seed không? Nếu không, bạn có thể bấm Bỏ qua cảnh báo này."
        ]
      },
      autoReview: {
        status: "uncertain",
        statusLabel: "AI chưa chắc · Nên tự kiểm",
        confidence: "medium",
        confidenceLabel: "Độ tự tin: Trung bình",
        reason:
          "Bài đã đủ các ý chính của Tiêu chí 2. AI không chắc TA có yêu cầu nêu chi tiết tên thư viện tách từ và random seed hay không — khuyên bạn tự cân nhắc trước khi áp dụng.",
        suggestedText:
          "Bộ dữ liệu gồm 1.200 bình luận sản phẩm tiếng Việt đã gán nhãn (Tích cực / Trung tính / Tiêu cực), chia 80% train (960 mẫu) và 20% test (240 mẫu, random_state=[điền nếu có]). Quy trình gồm chuẩn hóa chữ thường, tách từ bằng [tên thư viện], trích xuất đặc trưng TF-IDF (1–2 gram) và huấn luyện Logistic Regression baseline, đạt Macro-F1 = 0.78 trên tập test."
      }
    },
    {
      id: "c3",
      code: "Tiêu chí 3",
      title: "Độ sâu phần phân tích nguyên nhân lỗi",
      rubricText:
        "Phải chỉ ra ít nhất 2 nhóm nguyên nhân lỗi cụ thể kèm số liệu thống kê và tối thiểu 1 ví dụ trích dẫn trực tiếp từ error_log.txt; không chỉ nhận xét chung chung.",
      goodExample:
        "Trong 52/240 mẫu sai (21.7%), nổi bật 2 nhóm: (1) Câu phủ định kép/mỉa mai chiếm 19/52 lỗi (36.5%), VD #041 'không hẳn là tệ' bị đoán nhầm Tiêu cực; (2) Câu dài >45 từ trộn khen-chê chiếm 15/52 lỗi (28.8%), VD #087.",
      whyGood: "Chỉ rõ 2 nhóm lỗi cụ thể, có con số tỷ lệ và trích nguyên văn ví dụ từ log.",
      weakExample:
        "Mô hình dự đoán sai do dữ liệu nhiều nhiễu và mất cân bằng nhãn, độ chính xác chưa cao ở câu dài.",
      whyWeak: "Viết quá khái quát, không có con số và không trích dẫn ví dụ cụ thể — dễ bị chấm là sơ sài.",
      copilot: {
        status: "issue",
        statusLabel: "Thiếu bằng chứng",
        confidence: "high",
        confidenceLabel: "Độ tin cậy: Cao",
        excerpt: "dữ liệu có nhiều nhiễu và mất cân bằng nhãn... độ chính xác chưa cao ở các bình luận phức tạp hoặc câu dài.",
        finding:
          "Đoạn viết mới nêu nhận định khái quát. So với Tiêu chí 3, bài hiện đang thiếu: (1) số liệu tỷ lệ của ít nhất 2 nhóm lỗi cụ thể, và (2) tối thiểu 1 ví dụ câu bị đoán sai trích từ error_log.txt.",
        questions: [
          "Mở lại error_log.txt: 2 nhóm lỗi chiếm tỷ lệ cao nhất là nhóm nào và chiếm bao nhiêu trên tổng 52 mẫu sai?",
          "Bạn có thể trích 1 câu ví dụ thật từ log để minh họa vì sao mô hình TF-IDF bị nhầm không?"
        ]
      },
      autoReview: {
        status: "issue",
        statusLabel: "Chưa đạt rõ · Thiếu dẫn chứng",
        confidence: "high",
        confidenceLabel: "Độ tự tin: Cao",
        reason:
          "Nội dung hiện mới có 2 câu khái quát, chưa có số liệu tỷ lệ lỗi và ví dụ trích dẫn theo Tiêu chí 3. (Lưu ý: AI để trống phần số liệu để bạn tự kiểm chứng từ error_log.txt, không tự điền thay).",
        suggestedText:
          "Trên tổng số [điền số lỗi từ log]/240 mẫu test, có 2 nhóm nguyên nhân chính: (1) Câu phủ định kép/mỉa mai chiếm [điền số lượng & %] — ví dụ mẫu [#ID: trích 1 câu từ error_log.txt] bị mô hình đoán nhầm do TF-IDF chỉ bắt từ khóa đơn lẻ; (2) Câu dài trộn ý khen và chê chiếm [điền số lượng & %] — ví dụ mẫu [#ID], phần khen ở đầu câu lấn át kết luận chê ở cuối câu."
      }
    },
    {
      id: "c4",
      code: "Tiêu chí 4",
      title: "Đề xuất bước cải thiện tiếp theo",
      rubricText:
        "Đề xuất ít nhất 1 hành động cải thiện cụ thể gắn trực tiếp với nhóm lỗi đã phân tích ở Tiêu chí 3 và nêu rõ cách kiểm chứng hiệu quả.",
      goodExample:
        "Để xử lý nhóm lỗi câu phủ định kép (36.5%) và câu dài trộn khen-chê (28.8%), thử nghiệm fine-tune PhoBERT (nắm ngữ cảnh câu) và đo riêng tỷ lệ giảm lỗi trên 2 nhóm mẫu này trên tập test.",
      whyGood: "Hành động cải thiện gắn thẳng vào đúng lỗi ở Tiêu chí 3 và có cách đo kết quả.",
      weakExample:
        "Mình sẽ thu thập thêm dữ liệu và thử mô hình lớn hơn để tăng độ chính xác.",
      whyWeak: "Đề xuất quá chung chung, không cho thấy vì sao cách đó giải quyết được lỗi của mô hình hiện tại.",
      copilot: {
        status: "uncertain",
        statusLabel: "Còn mơ hồ",
        confidence: "medium-high",
        confidenceLabel: "Độ tin cậy: Trung bình – Cao",
        excerpt: "thu thập thêm dữ liệu và thử một mô hình lớn hơn để cải thiện độ chính xác.",
        finding:
          "Hướng cải thiện hiện còn rộng, chưa nêu rõ hành động đó nhằm xử lý nhóm lỗi cụ thể nào ở Tiêu chí 3 và sẽ đo lại hiệu quả bằng cách nào.",
        questions: [
          "Đề xuất của bạn (thêm dữ liệu loại gì, hoặc dùng mô hình/tiền xử lý nào) sẽ trực tiếp giảm nhóm lỗi nào trong error_log.txt?",
          "Sau khi thử, bạn sẽ đối chiếu chỉ số nào để biết cách cải thiện có tác dụng?"
        ]
      },
      autoReview: {
        status: "issue",
        statusLabel: "Nên làm rõ · Chưa gắn lỗi",
        confidence: "medium-high",
        confidenceLabel: "Độ tự tin: Trung bình – Cao",
        reason:
          "Đề xuất hiện chưa nối trực tiếp vào các nhóm lỗi của Tiêu chí 3 và thiếu cách kiểm chứng kết quả.",
        suggestedText:
          "Để xử lý trực tiếp 2 nhóm lỗi lớn nhất (câu phủ định kép và câu dài trộn khen-chê), ở vòng tới mình sẽ: (1) thử nghiệm mô hình hiểu ngữ cảnh câu (như PhoBERT) thay cho TF-IDF túi từ, và (2) bổ sung bộ tiền xử lý chuẩn hóa từ viết tắt; sau đó đánh giá lại Macro-F1 chung và tỷ lệ lỗi riêng trên 2 nhóm mẫu này."
      }
    }
  ]
};

window.LabUtils = {
  cloneInitial() {
    return JSON.parse(JSON.stringify(window.LAB_FIXTURE.initialSubmission));
  },
  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },
  renderFileTree(logMovedToResults, showActionBtn, onMoveFnName) {
    const moveBtn =
      !logMovedToResults && showActionBtn
        ? `<button class="btn btn-sm btn-primary" onclick="${onMoveFnName}()">Di chuyển vào results/</button>`
        : "";
    const statusBadge = logMovedToResults
      ? `<span class="badge badge-success">✓ Đúng vị trí</span>`
      : `<span class="badge badge-danger">! Đang ngoài results/</span>`;

    return `
      <div class="file-tree">
        <div style="font-weight:700; margin-bottom:6px; color:#334155;">📁 lab04-submission/</div>
        <div class="file-item"><span>├── 📄 README.md</span><span class="badge badge-neutral">Gốc</span></div>
        <div class="file-item"><span>├── 📓 model_eval.ipynb</span><span class="badge badge-neutral">Gốc</span></div>
        ${
          logMovedToResults
            ? `<div class="file-item file-ok"><span>└── 📂 results/error_log.txt</span><span>${statusBadge}</span></div>`
            : `<div class="file-item file-issue"><span>└── 📄 error_log.txt</span><span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${statusBadge}${moveBtn}</span></div>`
        }
      </div>
    `;
  },
  renderLogDrawer() {
    return `
      <details class="log-drawer">
        <summary>📄 Mở xem nhanh nội dung tệp error_log.txt (dữ liệu thực nghiệm mẫu)</summary>
        <pre>${window.LabUtils.escapeHtml(window.LAB_FIXTURE.errorLogSnippet)}</pre>
      </details>
    `;
  }
};
