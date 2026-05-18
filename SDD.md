# 供應商報價管理系統 (Supplier Quotation System) - 軟體設計文件 (SDD)

## 0. 文件資訊
| 項目 | 內容 |
|------|------|
| 文件版本 | 1.0 |
| 建立日期 | 2026年5月18日 |
| 最後更新 | 2026年5月18日 |
| 對應 PRD 版本 | 1.0 |
| 文件狀態 | 已核准 (針對 AI Agent 優化) |

---

## 1. 簡介

### 1.1 文件目的
本文件旨在為「供應商報價管理系統」提供詳盡的軟體設計描述。本文件將作為 **AI Coding Agent (如 Cursor, Claude Code, Gemini CLI)** 的主要參考指南，確保 AI 能理解系統架構、資料結構、API 規格及實作順序，進而生成高品質且一致的原始碼。

### 1.2 專案概述
- **專案目標**：數位化採購詢價流程，取代傳統 Excel 往返。提供管理端動態定義報價欄位、供應商在線填報、以及跨廠商數據彙整分析的功能。
- **核心功能摘要**：
    - 管理端自定義 ME/EE/MVA 等類別的報價範本。
    - 供應商透過專屬連結進入動態表單進行報價與增項。
    - 系統自動產生「跨供應商比價總表」與「分類成本佔比圖表」。
- **預期使用者**：採購經理 (Admin)、研發工程師、外部供應商 (Supplier)。

### 1.3 系統範圍
- **系統邊界**：本系統為企業內部工具，運行於公司區域網路或單機環境。
- **包含功能**：專案管理、範本定義、供應商管理、報價填寫、數據聚合分析、SQLite 數據持久化。
- **不包含功能**：多租戶 (SaaS) 架構、複雜的權限審核流 (BPM)、雲端對象存儲 (如 S3)、容器化部署。

### 1.4 術語與縮寫
| 術語 | 定義 |
|------|------|
| ME | Mechanical Engineering (機構件) |
| EE | Electrical Engineering (電子零件) |
| MVA | Manufacturing Value Added (加工費) |
| Upsert | Update or Insert (更新或新增) |
| Dynamic Field | 由管理員在前端定義並存儲於 JSON 格式中的非固定欄位 |

---

## 2. 技術架構

### 2.1 技術選型總覽
| 層級 | 技術選擇 | 版本 | 選用理由 |
|------|----------|------|----------|
| 前端框架 | React | 18.x | 業界主流，組件化開發效率高。 |
| 前端建置工具 | Vite | 最新 | 極速的開發服務與 HMR。 |
| UI 組件庫 | Tailwind CSS | 3.x | 快速構建響應式介面，對 AI 生成樣式極為友善。 |
| 後端框架 | Python FastAPI | 0.100+ | 基於型別提示 (Type Hints)，自動生成 OpenAPI 規格，AI 容易理解介面定義。 |
| 資料庫 | SQLite | 3.x | 零配置、文件型資料庫，完美符合單機與內部工具需求。 |
| ORM | SQLAlchemy | 2.x | 強大的 Python ORM，提供類型檢查，減少手寫 SQL 錯誤。 |
| 圖表庫 | Recharts | 最新 | React 專用圖表，語法直觀，適合呈現比價數據。 |

### 2.2 系統架構圖
```
┌─────────────────────────────────────────────────────────────┐
│                        用戶端 (Browser)                       │
│      (Chrome / Edge - Admin UI & Supplier UI)               │
└─────────────────────────────────────────────────────────────┘
                              │ HTTP / REST API
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      前端應用 (React + Vite)                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ Admin Module│  │Supplier Mod │  │ Shared UI   │          │
│  │ (Dashboard) │  │ (Form)      │  │ (Charts)    │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────┘
                              │ API Calls
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      後端服務 (FastAPI)                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ Project Svc │  │ Quote Svc   │  │ Analysis Svc│          │
│  │ (Management)│  │ (Submission)│  │ (Aggregator)│          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────┘
                              │ SQLAlchemy ORM
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                        資料庫 (SQLite)                        │
│             (File: quotation_system.db)                      │
└─────────────────────────────────────────────────────────────┘
```

### 2.3 目錄結構
```
supplier-quotation-system/
├── backend/                # FastAPI 後端
│   ├── app/
│   │   ├── main.py         # 應用程序入口
│   │   ├── database.py     # SQLite 連線配置
│   │   ├── models.py       # SQLAlchemy 模型
│   │   ├── schemas.py      # Pydantic 資料驗證模型
│   │   ├── crud.py         # 資料庫增刪改查邏輯
│   │   ├── services/       # 核心業務邏輯 (如聚合計算)
│   │   └── routers/        # API 路由拆分
│   ├── requirements.txt
│   └── .env
├── frontend/               # React 前端
│   ├── src/
│   │   ├── api/            # Axios API 定義
│   │   ├── components/     # 共用 UI 組件
│   │   ├── pages/          # 管理端與供應商頁面
│   │   ├── hooks/          # 自定義 Hook (如：數據抓取)
│   │   └── utils/          # 格式化、計算工具
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## 3. 資料設計

### 3.1 資料庫選型
- **選用資料庫**：SQLite
- **選用理由**：考慮到這是一個公司內部工具，數據量在萬級以內，SQLite 提供了極佳的便攜性與穩定性，無需安裝資料庫服務器，方便部署於一般 PC。
- **連線方式**：使用 SQLAlchemy 的 `create_engine` 進行連線，啟用 `PRAGMA foreign_keys = ON;` 以確保外鍵完整性。

### 3.2 實體關係圖 (ER Diagram)
```
[Projects] 1 ──── * [Suppliers]
    │
    └── 1 ──── * [Quotations]
                  │
                  └── 1 ──── * [QuotationItems]
```

### 3.3 資料表設計

#### **Table: `projects` (詢價專案)**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| name | VARCHAR | NO | - | 專案名稱 | - |
| code | VARCHAR | NO | - | 專案編號 | UNIQUE |
| deadline | DATETIME | NO | - | 截止日期 | - |
| status | VARCHAR | NO | 'OPEN' | 狀態 (OPEN/CLOSED) | - |
| field_configs | JSON | NO | '{}' | 定義必填項範本 | - |
| created_at | DATETIME | NO | CURRENT_TIMESTAMP | 建立時間 | - |

#### **Table: `suppliers` (供應商)**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| name | VARCHAR | NO | - | 供應商名稱 | - |
| access_token | VARCHAR | NO | - | 報價連結 Token | UNIQUE |

#### **Table: `quotations` (報價主表)**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| project_id | INTEGER | NO | - | 關聯專案 | FOREIGN KEY |
| supplier_id | INTEGER | NO | - | 關聯供應商 | FOREIGN KEY |
| updated_at | DATETIME | NO | CURRENT_TIMESTAMP | 最後更新時間 | - |

#### **Table: `quotation_items` (報價明細)**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| quotation_id | INTEGER | NO | - | 關聯報價 | FOREIGN KEY |
| category | VARCHAR | NO | - | 分類 (ME/EE/MVA...) | - |
| item_name | VARCHAR | NO | - | 項目名稱 | - |
| price | FLOAT | NO | 0.0 | 單價 | - |
| is_custom | BOOLEAN | NO | 0 | 是否為供應商自增項 | - |

---

## 4. 模組設計

### 4.1 模組總覽
| 模組名稱 | 檔案路徑 | 職責 | 依賴模組 |
|----------|----------|------|----------|
| Database Engine | `database.py` | 負責 SQLite 連線與 Session 管理 | - |
| Data Models | `models.py` | SQLAlchemy 資料庫模型定義 | Database Engine |
| CRUD Service | `crud.py` | 封裝所有對資料庫的原子操作 | Data Models |
| Aggregation Service | `services/agg_service.py` | 核心邏輯：將多個供應商數據轉置為對比矩陣 | CRUD Service |
| API Handlers | `routers/` | 處理 FastAPI 路由與參數驗證 | Pydantic Schemas |

### 4.2 Aggregation Service (`agg_service.py`)
**職責：** 負責將分散在不同供應商的 `quotation_items` 進行聚合。

**核心方法：**
```python
def get_comparison_matrix(project_id: int):
    """
    核心邏輯：
    1. 撈取該 Project 下所有供應商及其報價項目。
    2. 建立一個 Set，收集所有出現過的 item_name (包括必填項與供應商自稱項)。
    3. 遍歷供應商，填充對應項目的價格，不存在則設為 None。
    4. 返回格式化後的 JSON，供前端 Table 渲染。
    """
    pass
```

---

## 5. 介面設計

### 5.1 使用者介面 (UI) 設計

**頁面清單：**
| 頁面名稱 | 路徑 | 功能說明 | 主要元件 |
|----------|------|----------|----------|
| Admin Dashboard | `/admin` | 專案進度清單 | ProjectCard, Progress Bar |
| Project Editor | `/admin/new` | 設定專案與欄位範本 | DynamicFieldForm, DatePicker |
| Comparison View | `/admin/project/:id` | 核心比價總表與圖表 | TanStack Table, Recharts |
| Supplier Portal | `/quote/:token` | 供應商填報表單 | DynamicInputList, AutoSave |

### 5.2 API 設計 (FastAPI)

#### **Admin APIs**
- **`GET /api/projects`**: 獲取所有專案。
- **`POST /api/projects`**: 建立新專案。
  - Body: `{ name: str, code: str, deadline: datetime, field_configs: list }`
- **`GET /api/projects/{id}/analysis`**: 獲取比價矩陣數據。

#### **Supplier APIs**
- **`GET /api/supplier/auth?token={token}`**: 驗證 Token 並回傳專案資訊。
- **`POST /api/supplier/submit`**: 提交報價。
  - Body: `{ token: str, items: [{category, item_name, price, is_custom}, ...] }`
  - *Logic*: 系統執行 `Upsert`，先刪除舊項目再新增。

---

## 6. 安全設計
1.  **認證機制**：管理端暫不設限（預設公司內網信任）；供應商端使用 `UUID` 作為 `access_token`。
2.  **資料安全**：
    - 使用 SQLAlchemy 預編譯語句，完全杜絕 SQL Injection。
    - 截止日期檢查：後端在 `submit` 時，若目前時間大於 `deadline`，則拒絕寫入。
3.  **輸入驗證**：前端使用 `Zod` 進行格式校核，後端使用 `Pydantic` 進行強型別校驗。

---

## 7. 實作路徑 (Implementation Roadmap)

### 階段 1: 後端基礎架構 (建議由 AI Agent 第一步執行)
1.  安裝依賴：`fastapi`, `uvicorn`, `sqlalchemy`, `pydantic`.
2.  建立 `models.py`：定義四大資料表。
3.  建立 `database.py`：初始化 `sqlite:///quotation_system.db`。
4.  建立 `main.py`：設置基礎 FastAPI 路由。

### 階段 2: 核心 CRUD 與 專案管理 API
1.  實作 `POST /api/projects`：存儲專案及範本 (JSON)。
2.  實作 `GET /api/projects`：回傳專案清單與狀態。
3.  實作專屬 Token 生成邏輯。

### 階段 3: 前端動態表單開發
1.  初始化 React (Vite) + Tailwind。
2.  開發「管理端：專案建立頁面」：允許採購動態增刪必填項。
3.  開發「供應商：報價入口」：根據專案範本渲染 `Input` 列表，並允許按分類新增小項。

### 階段 4: 數據聚合與比價邏輯 (難點)
1.  後端實作 `agg_service.py`：處理跨廠商數據對齊。
2.  前端整合 `TanStack Table`：實作可橫向滾動的比價大表。
3.  前端整合 `Recharts`：實作按分類 (Category) 加總的並列長條圖。

### 階段 5: 優化與測試
1.  實作報價截止時間鎖定。
2.  實作金額自動計算 (Subtotal / Total) 邏輯。
3.  添加基本的錯誤提示 UI (Toast notification)。

---

**AI Agent 指令建議**：
> "請依照此 SDD 的『實作路徑』階段 1 開始執行，首先建立後端目錄結構與 SQLAlchemy 模型。請確保代碼符合 Python 型別標註規範。"