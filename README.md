# POP! 2K — 普普風線上時尚雜誌

從 Google AI Studio 透過 GitHub 匯入的 React + Vite + Tailwind CSS v4 專案，保留原有 POP! 2K 視覺設計、圖片、內容與所有互動功能（互動明星穿搭 Lookbook、獨家人物專訪、趨勢熱度分析、單品與品牌目錄、Web Audio BGM 與 `localStorage` 收藏/訂閱功能）。

## 技術棧與環境需求

- **框架**：React 19 + TypeScript 7 + Vite 8
- **樣式**：Tailwind CSS v4（`@tailwindcss/vite`）
- **圖示與字體**：`lucide-react`、Google Fonts（Ultra / Noto Sans TC / Chivo Mono / Material Symbols Outlined）
- **路由模式**：Hash 路由（`#home` / `#celebrities` / `#interview` / `#trend` / `#catalog`），相容於 GitHub Pages 靜態託管
- **Node.js**：`^20.19.0 || >=22.12.0`（本機環境為 `v26.15.1`，GitHub Actions 使用 Node `22`）

## 專案結構

```text
.
├── .github/workflows/deploy.yml   # GitHub Actions 自動建置並部署至 GitHub Pages
├── .env.example                   # 環境變數範本（不含真實金鑰）
├── .gitignore                     # 排除 node_modules、建置產物、暫存檔與機密/API Key
├── index.html                     # HTML 進入點與 Google Fonts 設定
├── package.json                   # 套件與 scripts
├── package-lock.json              # 鎖定相依版本供 npm ci 使用
├── tsconfig.json                  # TypeScript 設定
├── vite.config.ts                 # Vite 設定（支援 VITE_BASE_PATH 子路徑）
├── design/                        # 原始設計稿參考檔
└── src/
    ├── App.tsx                    # 主應用與 Hash 路由 / 狀態管理
    ├── index.css                  # POP! 2K 主題變數、普普網點與動畫樣式
    ├── main.tsx                   # React 掛載進入點
    ├── components/                # Header、BottomNav、PopImage、ProductModal、Overlays
    ├── data/magazineData.ts       # 雜誌文案、圖片 URL、單品與明星資料
    ├── utils/synthBgm.ts          # Web Audio API 120 BPM 合成器背景音樂
    └── views/                     # 首頁、明星穿搭、人物專訪、趨勢專題、單品目錄
```

## 本地安裝與啟動

```bash
# 1. 安裝套件（已修正 esbuild 版本與 Vite 8 的 peer dependency 衝突）
npm install

# 2. 啟動開發伺服器（預設 http://localhost:3000）
npm run dev
```

### 可用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（`--port=3000 --host=0.0.0.0`） |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run build` | 建置正式版靜態檔案至 `dist/` |
| `npm run preview` | 本地預覽 `dist/` 建置結果 |
| `npm run clean` | 清除 `dist` 與 `server.js` |

若要在本機模擬 GitHub Pages 子路徑建置：

```bash
VITE_BASE_PATH=/pop-fashion-magazine/ npm run build
npm run preview
```

## 環境變數與安全性說明

- `.env.example` 僅作為範本展示 `GEMINI_API_KEY`、`APP_URL` 欄位。
- 本專案目前為**純前端靜態網站**，原始碼中**未呼叫 Gemini API 或任何後端伺服器**，因此部署至 GitHub Pages **不需要設定 `GEMINI_API_KEY`**。
- 若未來新增需使用 API Key 的功能，請務必透過後端代理或 Serverless Function 處理，**切勿將真實 API Key 寫進前端程式碼或提交至 GitHub**。
- `.gitignore` 已排除：
  - 相依套件：`node_modules/`、`.pnp.*`
  - 建置與快取：`dist/`、`dist-ssr/`、`build/`、`coverage/`、`.vite/`、`.cache/`、`.turbo/`、`*.tsbuildinfo`
  - 機密與金鑰：`.env`、`.env.*`、`*.env`、`*.local`（保留 `!.env.example`）、`secrets/`、`*.pem`、`*.key`、`*.crt`、`*.p12`、`*.pfx`、`service-account*.json`
  - 暫存、測試產物與系統/編輯器檔：`*.log`、`tmp/`、`temp/`、`*.tmp`、`*.bak`、`playwright-report/`、`test-results/`、`.DS_Store`、`Thumbs.db`、`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`

## GitHub Actions 自動部署（GitHub Pages）

已新增 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)，會在每次推送至 `main` 分支（或手動觸發 `workflow_dispatch`）時執行：

1. Checkout 程式碼並設定 Node.js `22`（啟用 npm 快取）。
2. 透過 `actions/configure-pages@v5` 取得部署的 `base_path`。
3. 執行 `npm ci`、`npm run lint`（`tsc --noEmit`）。
4. 依據 `base_path` 動態設定 `VITE_BASE_PATH` 並執行 `npm run build`。
5. 上傳 `dist/` 並部署至 GitHub Pages。

### 首次啟用步驟

1. 將本次修改 `commit` 並 `push` 至 GitHub 的 `main` 分支。
2. 前往 GitHub Repository → **Settings** → **Pages**。
3. 在 **Build and deployment** → **Source** 選擇 **GitHub Actions**。
4. 前往 **Actions** 分頁確認 `Deploy to GitHub Pages` 工作流程執行完成，即可開啟部署網址：
   `https://wuweiwei0909-arch.github.io/pop-fashion-magazine/`

## 部署限制與注意事項

1. **外部圖片來源限制（重要，已實測驗證）**：`src/data/magazineData.ts` 中的 14 張圖片皆指向 Google AI Studio / Stitch 產生的外部連結（`https://lh3.googleusercontent.com/aida/...`）。經逐一比對原始設計稿 `design/*.html` 並執行 HTTP 實測（未帶 Google 登入 Cookie）：
   - 先前 `trendMetallicDetail` 漏了一個連字號（`-`），導致回傳 `400`，已依 `design/_______Y2K_____.html` 補齊並與其他連結一致。
   - **全部 14 張連結**在未登入 Google 帳號的環境下（例如其他訪客或無痕視窗），皆會重新導向至 `accounts.google.com` 並回傳 `text/html` 登入頁（非圖片檔），因而觸發 `PopImage` 顯示備援佔位卡片（`Sparkles`）。
   - 專案內與 Git 歷史均**不包含**原始本地圖片檔（`design/*.html` 內記錄的原檔名為 `../../images/*.jpg`，共 14 張：`hero_celeb_lookbook.jpg`、`product_sunglasses.jpg`、`product_jacket.jpg`、`product_bag.jpg`、`product_boots.jpg`、`product_skirt.jpg`、`product_headphones.jpg`、`interview_linda.jpg`、`interview_kai.jpg`、`interview_linda_backstage.jpg`、`celeb_minji_street.jpg`、`celeb_yuna_harajuku.jpg`、`trend_hero_runway.jpg`、`trend_metallic_detail.jpg`）。
   - 若要讓所有公開訪客都能穩定看到圖片，請將上述 14 張原圖放入 `public/images/`，再改用 `${import.meta.env.BASE_URL}images/<檔名>` 引用（即可完全相容 GitHub Pages 子路徑）。
2. **外部字體與圖示 CDN**：字體與 Material Symbols 圖示來自 Google Fonts，離線或受限網路環境下可能退回系統預設字體。
3. **無後端 API / 資料庫**：週報訂閱、文章書籤與單品收藏皆儲存於瀏覽器 `localStorage`（僅保留在使用者裝置中）。`package.json` 內保留了 AI Studio 匯入時附帶的 `@google/genai`、`express`、`dotenv` 等套件，目前前端原始碼未使用它們，為避免不必要更動故暫予保留。
4. **GitHub Pages 子路徑設定**：`vite.config.ts` 已改為讀取 `process.env.VITE_BASE_PATH || '/'`，避免部署至 `/pop-fashion-magazine/` 時 CSS/JS 資源發生 404。

## 操作與檢查紀錄

- **套件檢查與修正**：
  - `package.json` 原先設定 `"esbuild": "^0.25.0"`，與 `vite@8.4.5` 的 `peerOptional esbuild@"^0.27.0 || ^0.28.0"` 產生 `ERESOLVE` 衝突，導致無法直接執行 `npm install` / `npm ci`。
  - 已將 `esbuild` 調整為 `"^0.28.0"`，重新安裝套件成功（`0 vulnerabilities`），並產生 `package-lock.json`。
- **建置與型別檢查**：
  - `npm run lint`（`tsc --noEmit`）通過，無錯誤。
  - `npm run build` 與 `VITE_BASE_PATH=/pop-fashion-magazine/ npm run build` 皆建置成功，確認資源路徑已正確加上 `/pop-fashion-magazine/` 前綴。
- **Vite 與 CI 設定**：
  - 更新 `vite.config.ts` 加入 `base: process.env.VITE_BASE_PATH || '/'`。
  - 新增 `.github/workflows/deploy.yml` 並完善 `.gitignore`。
- **本地驗證紀錄**：
  - `npm run dev` 已於 `http://localhost:3000/` 啟動，經 HTTP 檢查首頁與原始模組（`/`、`/src/main.tsx`、`/src/App.tsx`、`/src/index.css`）皆回傳 `200`。
  - 圖片 URL 檢查與修正：
    - 確認 14 張圖片均為 `https://lh3.googleusercontent.com/aida/...` 外部連結，無本機絕對路徑或檔名大小寫錯誤。
    - 發現並修正 `trendMetallicDetail` 缺少 1 個 `-` 字元導致 HTTP `400` 的錯誤（已與 `design/_______Y2K_____.html` 100% 同步）。
    - 修正 `PopImage.tsx` 在切換 `src` 時重設 `failed` 狀態，避免切換單品熱點時卡在備援佔位卡片。
    - 已記錄外部連結需 Google 登入驗證的公開部署限制與 14 張缺少的原始圖片檔名。
  - 備註：因本機 Chrome 未開啟遠端偵錯（`chrome://inspect/#remote-debugging`），未能執行自動化瀏覽器點擊檢查，建議直接開啟 `http://localhost:3000/` 進行視覺與互動覆核。
