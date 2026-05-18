# TODO 任務清單

## Phase 1: 後端基礎架構
- [x] Task 1.1: 建立後端目錄結構與 `requirements.txt`
- [x] Task 1.2: 實作 `database.py` (SQLite & SQLAlchemy Session)
- [x] Task 1.3: 實作 `models.py` (定義 Projects, Suppliers, Quotations, QuotationItems)
- [x] Task 1.4: 初始化 `main.py` 與基礎 FastAPI 路由

## Phase 2: 核心 CRUD 與專案管理 API
- [x] Task 2.1: 實作 `schemas.py` (Pydantic models)
- [x] Task 2.2: 實作 `crud.py` (基礎增刪改查邏輯)
- [x] Task 2.3: 實作專案建立 API (`POST /api/projects`) 與 Token 生成
- [x] Task 2.4: 實作專案清單 API (`GET /api/projects`)

## Phase 3: 前端整合與動態表單開發
- [x] Task 3.1: 前端 Axios 設定與 API 串接基礎
- [x] Task 3.2: 整合「管理端：專案建立」頁面與後端
- [x] Task 3.3: 整合「供應商：報價填報」頁面與後端

## Phase 4: 數據聚合與比價分析
- [x] Task 4.1: 實作 `agg_service.py` (跨供應商數據聚合矩陣)
- [x] Task 4.2: 實作比價 API (`GET /api/projects/{id}/analysis`)
- [x] Task 4.3: 前端實作比價大表 (TanStack Table) 與圖表 (Recharts) 整合

## Phase 5: 最終優化與驗證
- [x] Task 5.1: 實作報價截止時間鎖定邏輯
- [x] Task 5.2: 完善錯誤處理與 UI 提示 (Toasts)
- [x] Task 5.3: 全系統整合測試與驗證
