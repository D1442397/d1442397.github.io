/**
 * 占卜結果資料庫
 * 開發者可在此處自由修改或新增占卜結果，統一集中管理
 * 格式要求包含: title, description, work, study, love, money, closing
 */
const divinationData = [
    {
        title: "大吉 🌟",
        description: "星辰為你引路，你的能量正處於巔峰狀態！",
        work: "事業順風順水，有晉升、加薪或遇到貴人的大好機會。",
        study: "學習力爆棚，能輕鬆理解複雜概念，考試容易超常發揮。",
        love: "桃花盛開！單身者有浪漫邂逅，有伴者感情升溫形影不離。",
        money: "財運亨通，投資有驚喜回報，可能會有意外之財入帳。",
        closing: "大膽前進吧，整個宇宙都在背後支持你！"
    },
    {
        title: "中吉 ✨",
        description: "運勢平穩向上，付出的努力開始看見真實回報。",
        work: "工作表現被認可，雖然需付出汗水，但收穫豐碩且踏實。",
        study: "按部就班就能有好成績，非常適合挑戰之前覺得困難的科目。",
        love: "感情穩定發展，多表達內心真實想法能讓關係更進一步。",
        money: "正財運佳，努力工作帶來的收入穩定增長，但不宜過度投機。",
        closing: "保持現在的節奏與自信，美好事物正在向你靠近。"
    },
    {
        title: "小吉 🍀",
        description: "日常中充滿微小的確幸，心情愉悅舒適的一段時期。",
        work: "工作上有小確幸，可能是與同事合作愉快或順利完成延宕的小項目。",
        study: "找到適合自己的學習節奏，保持好奇心會讓你學得更開心。",
        love: "有機會與心儀對象有良好的小小互動，順其自然發展最好。",
        money: "財運平平，但有意外省錢的小幸運，例如買到打折好物。",
        closing: "用心體會生活中的每個微小美好，快樂其實就在身邊。"
    },
    {
        title: "末吉 🌙",
        description: "猶如黎明前的平靜，目前進展或許不明顯，但好事多磨。",
        work: "可能會遇到一些小阻礙，但耐心解決後會學習到寶貴的經驗。",
        study: "遇到瓶頸時請不要氣餒，換個角度思考或請教他人會茅塞頓開。",
        love: "感情處於模糊期，需要更多的溝通、包容與等待來釐清彼此心意。",
        money: "財運起伏不大，建議謹慎理財，養成記帳檢視開銷的好習慣。",
        closing: "耐心是你現在最強大的武器，堅持下去終將雲開見月明！"
    },
    {
        title: "平 ⚖️",
        description: "萬物處於平衡狀態，無風無浪也是一種難得的寧靜福氣。",
        work: "按件就班完成份內工作，不求有功但求無過的安穩日子。",
        study: "保持平常心，穩紮穩打即可，不需要給自己太大的無謂壓力。",
        love: "平淡見真情，學會享受平凡日子裡互相陪伴的安心感。",
        money: "收支達到完美的平衡，沒有太多意外開銷也沒有天降橫財。",
        closing: "平平淡淡才是真，好好享受這份得來不易的寧靜吧。"
    },
    {
        title: "小凶 🌧️",
        description: "運勢稍顯低迷，可能會遇到一些令人煩心的小插曲。",
        work: "留意職場溝通上的誤會，發送重要訊息前記得多檢查一遍語氣與內容。",
        study: "容易分心走神，建議清理桌面或改變學習環境來重新提升專注力。",
        love: "可能會有些摩擦或小口角，各退一步，多點包容與同理就能化解。",
        money: "管好錢包，容易有衝動購物或粗心遺失小物品的可能。",
        closing: "雖然天空下了點小雨，但別忘了雨後總會迎來美麗的彩虹。"
    },
    {
        title: "凶 🌪️",
        description: "挑戰接踵而來，這是考驗你應變與抗壓能力的關鍵時刻。",
        work: "壓力倍增，任務繁重，建議排定好優先順序，不要獨自硬撐請尋求協助。",
        study: "學習進度落後或成績不理想，需要徹底重新檢視並調整學習方法。",
        love: "容易因為誤解而產生裂痕，切忌冷戰，勇敢且溫和地面對問題核心。",
        money: "有破財風險，極力避免大筆投資或借錢給不熟悉的對象。",
        closing: "風暴過後的大地將會更加堅固，你其實比想像中更強壯！"
    },
    {
        title: "大凶 ⛈️",
        description: "烏雲密布，諸事進展不如預期，強烈建議低調行事。",
        work: "重大決策容易出現盲點與失誤，目前宜守不宜攻，盡量保持現狀不變。",
        study: "壓力大到無法呼吸，請務必給自己放個假，身心健康絕對是最重要的。",
        love: "面臨重大考驗，若真的不適合，學會優雅地放手也是一種人生的成長。",
        money: "財務狀況緊繃，必須嚴格控管每一筆開銷，立刻停止一切不必要的支出。",
        closing: "觸底就會反彈，現在是最艱難的時刻，咬牙撐過去就是光明！"
    },
    {
        title: "神秘星象 🌌",
        description: "命運之輪出現奇異的轉動，無法預測的變化即將發生！",
        work: "職涯會有意想不到的劇烈轉折，可能帶來危機，也可能讓你一戰成名。",
        study: "靈感呈現爆炸狀態，在創意或非傳統領域會有驚人且突破框架的表現。",
        love: "前世的緣分可能在今生奇蹟重逢，或是單純迎來如偶像劇般的劇情大反轉。",
        money: "財運極度不穩定，大好大壞交替出現，刺激無比但請保留保命本錢。",
        closing: "張開雙臂擁抱未知吧！你正在寫下一段專屬於你的傳奇故事！"
    },
    {
        title: "天降驚喜 🎁",
        description: "宇宙秘密為你準備了一個特別的驚喜禮物即將送達！",
        work: "期待已久的好消息即將傳來，可能是夢寐以求的錄取通知或接合約。",
        study: "突然頓悟了某個深奧的道理，學習進入流暢無比的心流狀態。",
        love: "被告白或是收到伴侶精心準備的浪漫驚喜，甜度直接破表。",
        money: "走在路上撿到或發現遺忘金錢的機率大幅提升，買張彩券試試手氣？",
        closing: "隨時保持期待與微笑，準備好雙手接收宇宙的豐盛禮物！"
    }
];

// 初始化 DOM 元素選取
const startBtn = document.getElementById('start-btn');
const retryBtn = document.getElementById('retry-btn');
const divinationArea = document.getElementById('divination-area');
const resultArea = document.getElementById('result-area');
const magicCircle = document.getElementById('magic-circle');

// 綁定結果顯示文字的 DOM 節點
const resultTitle = document.getElementById('result-title');
const resultDesc = document.getElementById('result-desc');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultClosing = document.getElementById('result-closing');

/**
 * 處理「開始占卜」的核心流程
 */
function startDivination() {
    // 1. 禁用按鈕避免重複點擊，並更改提示文字
    startBtn.disabled = true;
    startBtn.textContent = "與宇宙連線中...";
    startBtn.style.opacity = '0.7';
    
    // 2. 加入旋轉與發光特效
    magicCircle.classList.add('spinning');
    
    // 3. 模擬神秘的運算時間 (2.5秒)，增加期待感
    setTimeout(() => {
        // 使用 Math.random 隨機抽選占卜結果
        const randomIndex = Math.floor(Math.random() * divinationData.length);
        const result = divinationData[randomIndex];
        
        // 將抽取到的資料填入畫面
        displayResult(result);
        
        // 切換顯示區塊 (隱藏占卜區，顯示結果區)
        divinationArea.classList.add('hidden');
        resultArea.classList.remove('hidden');
        
        // 將首頁重設狀態，方便下次退回時是正常狀態
        startBtn.disabled = false;
        startBtn.textContent = "開始占卜";
        startBtn.style.opacity = '1';
        magicCircle.classList.remove('spinning');
    }, 2500);
}

/**
 * 將傳入的占卜資料渲染至 DOM 中
 * @param {Object} data 單筆占卜結果物件
 */
function displayResult(data) {
    resultTitle.textContent = data.title;
    resultDesc.textContent = data.description;
    resultWork.textContent = data.work;
    resultStudy.textContent = data.study;
    resultLove.textContent = data.love;
    resultMoney.textContent = data.money;
    resultClosing.textContent = data.closing;
}

/**
 * 重置回初始占卜畫面
 */
function resetDivination() {
    // 隱藏結果區，顯示主畫面
    resultArea.classList.add('hidden');
    divinationArea.classList.remove('hidden');
    
    // 重置動畫，讓結果再次顯示時能觸發 popIn 動畫
    resultArea.style.animation = 'none';
    setTimeout(() => {
        resultArea.style.animation = '';
    }, 10);
    
    // 將畫面平滑滾動回頂端
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 綁定按鈕點擊事件監聽器
startBtn.addEventListener('click', startDivination);
retryBtn.addEventListener('click', resetDivination);
