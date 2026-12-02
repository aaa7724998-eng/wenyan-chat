# 墨韻雅言（Wenyan Chat）

以文言文與您對談的純靜態網頁書齋，專為 **GitHub Pages** 打造，無須後端伺服器，開啟網頁即可使用。

> **線上體驗（GitHub Pages）**：[https://aaa7724998-eng.github.io/wenyan-chat/](https://aaa7724998-eng.github.io/wenyan-chat/)

## 主要功能

- **開卷即用・免金鑰雅言模式**：無須填寫任何 API Key，打開網頁即可與古代文人對談，並支援傳統時辰問時與簡易白話轉文言潤色。
- **直連 AI 模型（BYOK）**：支援在瀏覽器直接綁定以下 AI 服務，獲得不限主題、道地流暢的大型語言模型文言對話：
  - **Google Gemini API**（推薦，Google AI Studio 提供免費額度；支援 `gemini-3.5-flash-lite`、`gemini-4-hydrogen`、`gemini-3.8-flash` 一鍵切換）
  - **GitHub Models**（使用具 `models:read` 權限之 GitHub Personal Access Token）
  - **OpenAI API** / **OpenRouter** / **自訂 OpenAI 相容端點**（DeepSeek、Groq、本機 Ollama 等）
- **四種古文風骨切換**：
  - **翰林書生**：唐宋散文尺牘風格，溫潤典雅
  - **太史令**：《史記》筆法，簡練直筆
  - **竹林隱士**：魏晉清談莊老遺韻，瀟灑超然
  - **先秦墨辯**：《墨子》論理風格，條理分明
- **白話今譯對照**：可隨時開關每則文言覆箋下方的白話翻譯，邊聊邊學文言文。
- **語音朗讀與語音輸入**：內建瀏覽器 Web Speech API，支援語音提問與朗讀文言文覆箋。
- **宣紙日間 / 墨硯夜間主題**，並支援**匯出 Markdown 對談卷軸**。
- **支援 PWA（安卓／手機安裝為獨立 App）**：用 Android Chrome 開啟網址後，點左側「安裝為手機 App」或瀏覽器選單「安裝應用程式」，即可全螢幕獨立執行，並支援離線開啟免金鑰雅言模式。

## 隱私與安全

所有設定與 API Key 皆僅儲存於使用者本機瀏覽器的 `localStorage`，並由瀏覽器直接發送請求至您所選的 AI 供應商，不會經過任何第三方代理伺服器，也不會寫入 GitHub 儲存庫。

## 本機預覽

本專案採用純原生 HTML / CSS / ES Modules，無須安裝建置工具，只要啟動任意靜態伺服器即可：

```bash
python3 -m http.server 8080
```

隨後開啟 `http://localhost:8080` 即可預覽。
