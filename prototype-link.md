# Đường dẫn 3 Micro-prototype A / B / C — Nhóm `NHOMCANHTV`

Bộ 3 micro-prototype được xây dựng bằng **HTML / CSS / JavaScript thuần** (không cần cài đặt, không cần backend/API), nằm ngay trong thư mục [`prototypes/`](./prototypes/) của repo này.

## 1. Link trực tiếp (sau khi bật GitHub Pages trên repo)

> **Hướng dẫn mở quyền truy cập cho Giảng viên / TA:** Vào `Settings → Pages → Source: Deploy from a branch → Branch: main / (root)` để kích hoạt link web công khai cho các đường dẫn bên dưới.

| Phương án | Cơ chế Human–AI | Đường dẫn file trong repo | Link GitHub Pages |
| :--- | :--- | :--- | :--- |
| **Trang điều phối (Launcher A/B/C)** | Chọn thứ tự luân phiên + Ghi chú ẩn Facilitator | [`prototypes/index.html`](./prototypes/index.html) | https://haanh293.github.io/K5-Track1-Day19-NHOMCANHTV/prototypes/ |
| **Option A** | Self-Check Rubric & Mẫu đối chiếu *(User-Led / Không AI)* | [`prototypes/option-a.html`](./prototypes/option-a.html) | https://haanh293.github.io/K5-Track1-Day19-NHOMCANHTV/prototypes/option-a.html |
| **Option B** | On-Demand Diagnostic Co-pilot *(Human-in-the-Loop)* | [`prototypes/option-b.html`](./prototypes/option-b.html) | https://haanh293.github.io/K5-Track1-Day19-NHOMCANHTV/prototypes/option-b.html |
| **Option C** | Pre-Submit Auto Review & Quick-Fix *(AI-Initiated with Review)* | [`prototypes/option-c.html`](./prototypes/option-c.html) | https://haanh293.github.io/K5-Track1-Day19-NHOMCANHTV/prototypes/option-c.html |

## 2. Cách chạy nhanh trực tiếp trên máy tính khi kiểm thử trên lớp

1. Mở thư mục `prototypes/` trên máy tính.
2. Nhấp đúp mở file `prototypes/index.html` bằng trình duyệt (Chrome / Edge / Safari).
3. Chọn đúng **thứ tự luân phiên** cho phiên test (`A → B → C`, `B → C → A`, hoặc `C → A → B`) và đưa máy cho người tham gia tự thao tác.
4. Sau mỗi phiên, bấm nút **`↺ Đặt lại trạng thái ban đầu (Reset)`** trên góc phải màn hình (hoặc tải lại trang) để đưa dữ liệu mẫu về nguyên trạng `v0`.

## 3. Thành phần dùng chung 70%

- **Giao diện & màu sắc chuẩn hóa:** [`prototypes/shared/styles.css`](./prototypes/shared/styles.css)
- **Dữ liệu mẫu & Canned AI Outputs:** [`prototypes/shared/fixture.js`](./prototypes/shared/fixture.js)
