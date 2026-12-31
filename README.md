# English Learning Hub

一個可以每天持續使用的個人英文學習平台，為 TOEIC 約 700–800、閱讀與聽力中上、口說與寫作較弱的學習者設計。

長期目標：自然的日常英文溝通、外商英文面試、半導體產業供應鏈與物控（Material Planning）工作英文，並訓練不依賴中文翻譯也能組織英文句子。

## 功能

- **Dashboard 總覽**：今日進度、連續／累積學習天數、累積學習時間、文法正確率、單字掌握度、弱點摘要、最近 7 天學習圖表與歷史紀錄。
- **今日計畫（30 分鐘）**：Grammar 8 分鐘、Vocabulary 7 分鐘、Listening 7 分鐘、Speaking 5 分鐘、Review 3 分鐘，點選直接開始，完成自動打勾。
- **Grammar Training**：四選一文法題，難度 Lv.1–5 依答題表現自動調整（連續答對升級、連續答錯降級），出題偏重弱點類型、不重複已熟悉題目；每題附繁體中文解析，說明正解與其他選項為什麼不對。
- **Vocabulary**：每日 10 個實用單字（依日期輪替），含英文定義、繁中意思、自然例句與商務片語；翻卡學習、熟悉度標記、單字測驗（選意思／選字填句），不熟單字優先複習。
- **Listening**：工作會議、供應商通話、面試與日常對話聽力，使用瀏覽器內建語音（speechSynthesis）播放，可調語速逐步加速；理解選擇題、作答後開啟逐字稿與重點片語。**注意：語音品質與可用聲音依裝置／瀏覽器而異**，建議使用 Chrome 或 Edge 取得較自然的 en-US 語音。
- **Speaking**：日常、外商面試、工作情境，先選最自然的回應，再看參考答案、句型框架與常見文法／用詞錯誤，開口跟讀；支援的瀏覽器可選用語音辨識練習（非必要功能）。
- **Business English**：半導體與物控十大主題——Material Planning、Supply Chain Management、Inventory Control、Purchase Orders、Material Shortage、Lead Time、Supplier Communication、Forecast Management、Delivery Schedule、Production Planning——每課含關鍵片語、真實工作郵件／會議節錄與小測驗。
- **Error Tracking**：所有答錯題目自動記錄並分類（時態、條件句、搭配詞、單字、聽力等），統計常犯錯誤，依 1／3／7／14 天間隔安排複習，顯示最近 7 天正確率趨勢。
- **設定**：匯出／匯入進度 JSON、重置進度。

互動設計：以選擇題為主、減少手動輸入、作答立即顯示答案與解析、依表現調整難度、保留每次學習紀錄、支援手機與電腦、深色模式跟隨系統。

## 本機執行

不需要安裝任何套件，也不需要 build 步驟。

方法一：直接用瀏覽器開啟 `index.html`。

方法二（建議，行為與正式部署一致）：

```bash
cd english-learning-hub
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

## 部署到 GitHub Pages

本專案已附上 GitHub Actions workflow（`.github/workflows/pages.yml`），使用官方 Pages actions 自動部署。

1. 將本專案 push 到 GitHub repository（例如 `english-learning-hub`）。
2. 到 repository 的 **Settings → Pages**，在 **Build and deployment → Source** 選擇 **GitHub Actions**。
3. 之後每次 push 到 `main` 分支，workflow 會自動部署；網站網址會出現在 Settings → Pages 與 Actions 執行結果中，格式通常為 `https://<username>.github.io/english-learning-hub/`。

也可以不使用 Actions：在 Settings → Pages 選擇 **Deploy from a branch**，分支選 `main`、資料夾選 `/ (root)` 即可（專案已附 `.nojekyll`）。

## 資料儲存與隱私

- 學習紀錄（答題結果、錯題庫、單字熟悉度、學習天數等）保存在瀏覽器的 **localStorage**（key：`elh-v1`），**只存在你的裝置上**，不會上傳到任何伺服器。
- 不同裝置／瀏覽器的紀錄不會自動同步；換裝置前請到「設定」匯出 JSON，再到新裝置匯入。
- 本專案**不含任何 API Key、個人敏感資料或追蹤程式**，不需要帳號即可使用。

## 資料夾結構

```
english-learning-hub/
├── index.html                  # 網站入口
├── .nojekyll                   # GitHub Pages 設定
├── .github/workflows/pages.yml # GitHub Pages 自動部署
├── assets/
│   ├── css/styles.css          # 樣式（簡約高級風、深色模式）
│   └── js/
│       ├── app.js              # 應用邏輯（畫面、測驗、進度、複習排程）
│       ├── data-grammar.js     # 文法題庫
│       ├── data-vocab.js       # 單字庫
│       ├── data-listening.js   # 聽力素材
│       ├── data-speaking.js    # 口說情境
│       └── data-business.js    # 商務英文課程
└── README.md
```

## 如何新增教材

教材與程式邏輯分離，直接編輯 `assets/js/data-*.js` 即可，格式如下：

- **文法題**（`data-grammar.js`）：`{id, cat, level(1-5), q, options[4], answer(0-3), explain}`，`cat` 可用：`tense`、`conditionals`、`passive`、`modals`、`prepositions`、`articles`、`relative-clauses`、`gerund-infinitive`、`comparatives`、`word-form`、`collocation`、`sentence-structure`。`explain` 請同時說明其他選項為什麼不對。
- **單字**（`data-vocab.js`）：`{id, word, pos, en, zh, example, phrase, phraseZh}`。
- **聽力**（`data-listening.js`）：`{id, title, level, script:[{speaker,text}], questions:[{q,options,answer,explain}], phrases:[{en,zh}]}`。
- **口說**（`data-speaking.js`）：`{id, category(daily/interview/work), title, prompt, choices[4], answer, choiceExplain, reference, frames[], pitfalls:[{wrong,right,note}]}`。
- **商務英文**（`data-business.js`）：`{id, topic, title, intro, phrases:[{en,zh,example}], excerpt:{type(email/meeting),title,body}, quiz:[{q,options,answer,explain}]}`。

新增後重新整理頁面即可生效；部署到 GitHub Pages 只需 push。

## 技術

Vanilla HTML / CSS / JavaScript，無框架、無 build 步驟，長期維護簡單，GitHub Pages 直接部署。語音播放使用 Web Speech API（speechSynthesis），語音辨識為選用功能（SpeechRecognition，依瀏覽器支援）。
