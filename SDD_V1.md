# 供應商報價管理系統 (Supplier Quotation System) SDD V1

## 1. 系統架構實作細節

### 1.1 前端棧 (Frontend Stack)
*   **框架**: React 19 + TypeScript
*   **樣式**: Tailwind CSS (v4) + Lucide Icons
*   **動畫**: motion/react (Framer Motion)
*   **圖表**: Recharts
*   **路由**: react-router-dom (v7)

### 1.2 後端棧 (Backend Stack)
*   **框架**: FastAPI (Python 3.13)
*   **資料庫**: SQLite + SQLAlchemy 2.0
*   **AI 模型**: Google Gemini 2.0 Flash (via `google-genai`)
*   **環境管理**: python-dotenv

---

## 2. API 介面規格 (已實作)

### 2.1 專案管理
*   `GET /api/projects/`: 獲取所有專案列表。
*   `POST /api/projects/`: 建立新專案（含動態欄位配置）。
*   `GET /api/projects/{id}/analysis`: 獲取比價矩陣數據。
*   `GET /api/projects/{id}/ai-insights`: 獲取 Gemini 產生的 AI 建議。

### 2.2 供應商操作
*   `GET /api/supplier/auth?token={token}`: 驗證供應商權限。
*   `POST /api/supplier/submit`: 提交報價數據。

---

## 3. 核心邏輯設計

### 3.1 AI 分析邏輯 (`ai_service.py`)
1.  從 `agg_service` 獲取結構化的比價矩陣。
2.  將數據轉換為 Prompt 餵給 Gemini 2.0 Flash。
3.  要求 AI 以「採購專家」視角，針對 ME/EE/Other 提供 3 點繁體中文優化建議。

### 3.2 數據聚合邏輯 (`agg_service.py`)
*   使用 SQLAlchemy 查詢 `Quotations` 與 `QuotationItems`。
*   動態計算各分類（Category）在各供應商（Supplier）下的總和。
*   處理「供應商自定義項」與「管理員必填項」的對齊問題。

---

## 4. UI/UX 設計規範

### 4.1 Bento Grid 佈局
*   使用 CSS Grid 將內容劃分為不同大小的卡片 (Tiles)。
*   左側大卡片 (Col-8)：供應商總價長條圖。
*   右側卡片 (Col-4)：成本結構圓餅圖。
*   底部大卡片 (Col-12)：AI 智慧優化建議面板（背景使用淺黃色 #FFFBEB 區分）。

### 4.2 動態效果
*   進入頁面時使用 `motion.div` 的 `opacity` 與 `y` 位移效果，提升系統「活潑感」。
*   卡片懸停 (Hover) 時增加陰影深度與輕微縮放。

---

## 5. 品質保證 (QA) 架構

### 5.1 後端測試 (`pytest`)
*   使用記憶體型 SQLite (`test_temp.db`) 進行 API 單元測試。
*   涵蓋範疇：專案建立、報價提交、分析數據準確性。

### 5.2 前端測試 (`vitest`)
*   使用 `@testing-library/react` 進行元件掛載測試。
*   使用 `vi.mock` 模擬 API 呼叫，驗證介面在不同數據狀態下的渲染邏輯。
