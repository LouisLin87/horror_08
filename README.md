# 第二份答卷 · V8

八題臨床資料覆核遊戲。檔案中的機構、人物、代號與案情均為虛構。可用 Android Chrome、iOS Safari 或桌面瀏覽器進入遊戲。

每題限時 120 秒，題頭圓圈顯示剩餘秒數。逾時記為缺件，累計三題時原筆調閱封存，只能照所規結卷。

## 發布到 GitHub Pages

1. 解壓縮 ZIP。在 GitHub 儲存庫開啟 **Add file → Upload files**，上傳解壓縮後的全部內容。讓 `index.html`、`.nojekyll` 和 `whispers/` 位於儲存庫根目錄。
2. 送出變更後，開啟 **Settings → Pages**。在 **Source** 選 **Deploy from a branch**，選 `main` 與 `/(root)`，然後按 **Save**。
3. 等部署完成後，回到 **Settings → Pages**，點 **Visit site**。把開啟的遊戲網址分享給玩家。

[GitHub Pages 發布說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 共用排行榜

正式的 Google Apps Script 網址已填入 `leaderboard-config.js`。玩家完成任一結局後，遊戲會送出本局識別碼與三項評分。首頁依選擇的指標顯示前五名，每局使用隨機分配的遮蔽姓名。

「槍決執畢」結局使用 LeMudCrab 的單發 1911 音效，採 CC0 授權。 [Freesound 音效來源](https://freesound.org/people/LeMudCrab/sounds/163456/)
