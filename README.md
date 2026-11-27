# 第二份答卷 · V8

遊戲劇情、角色與結局插圖皆為 AI 創作，如有雷同皆屬巧合。

八題臨床資料覆核遊戲。檔案中的機構、人物、代號與案情均為虛構。可用 Android Chrome、iOS Safari 或桌面瀏覽器進入遊戲。

每題限時 120 秒，題頭圓圈顯示剩餘秒數。選項下方列出各自的採信率，選定後抽判一次。 作答後另顯示該項覆核附註，結局頁列出三項評等。逾時記為缺件，未採信記為駁回。缺件三題或駁回四題即封存原筆，只能照所規結卷。

答卷未封存時可調閱原筆。依本局受採信的選項，結卷頁也可能出現告密者、被洗腦者或冷血者的專屬入口。亂碼與暗紅血印會短暫覆在題幹或註記的個別字上。

## 發布到 GitHub Pages

1. 解壓縮 ZIP。在 GitHub 儲存庫開啟 **Add file → Upload files**，上傳解壓縮後的全部內容。讓 `index.html`、`.nojekyll` 和 `whispers/` 位於儲存庫根目錄。
2. 送出變更後，開啟 **Settings → Pages**。在 **Source** 選 **Deploy from a branch**，選 `main` 與 `/(root)`，然後按 **Save**。
3. 等部署完成後，回到 **Settings → Pages**，點 **Visit site**。把開啟的遊戲網址分享給玩家。

[GitHub Pages 發布說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 共用排行榜

正式的 Google Apps Script 網址已填入 `leaderboard-config.js`。玩家完成任一結局後，遊戲會送出本局識別碼與三項評分。首頁依選擇的指標顯示前五名，每局使用隨機分配的遮蔽姓名。

「槍決執畢」結局使用 LeMudCrab 的單發 1911 音效，採 CC0 授權。 [Freesound 音效來源](https://freesound.org/people/LeMudCrab/sounds/163456/)
