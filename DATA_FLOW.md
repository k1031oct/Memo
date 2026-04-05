# DATA_FLOW for MEMO (Windows Edition)

## システム構造
└─ プロジェクトルート (c:\Engineering\Windows\MEMO)
   ├─ UI Layer (React + Vite)
   │  └─ Frontend Components
   │     ├─ MemoList (Glassmorphism デザイン)
   │     └─ Editor (オートセーブ対応)
   ├─ Presentation Layer (MVVM)
   │  └─ MemoViewModel (Custom Hooks)
   │     └─ State: MemoUiState (ID, Content, Timestamp)
   ├─ Domain Layer (Repository)
   │  └─ MemoRepository (Tauri Invoke 抽象化)
   └─ Data Layer (Tauri v2 + SQLite)
      ├─ src-tauri (Rust Backend)
      │  ├─ commands.rs (CRUD API)
      │  └─ main.rs (App Logic)
      └─ SQLite Database (Memos Table)

## データフローの定義
1. **初期ロード**:
   └─ Frontend (useEffect) → ViewModel (fetchMemos) → Repository (invoke) → Rust (CRUD) → SQLite → List 更新
2. **メモ追加/保存**:
   └─ UI (onChange/Blur) → ViewModel (saveMemo) → Repository (invoke) → Rust (Upsert) → SQLite
3. **メモ削除**:
   └─ UI (Delete Click) → ViewModel (deleteMemo) → Repository (invoke) → Rust (Delete) → SQLite
