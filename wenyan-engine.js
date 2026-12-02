/**
 * 墨韻雅言 — 文言文對話核心引擎 (wenyan-engine.js)
 * 支援：
 * 1. 免金鑰內建雅言引擎（立即於 GitHub Pages 運作）
 * 2. 直連 AI API（Google Gemini / GitHub Models / OpenAI 相容端點）
 */

export const PERSONAS = {
  mohist: {
    id: 'mohist',
    dynasty: '先秦',
    period: '春秋戰國（約前770－前221）',
    name: '先秦墨辯',
    seal: '秦',
    tag: '先秦・諸子論理',
    subtitle: '春秋戰國・古樸質直、層層推論',
    description: '效法《墨子》《荀子》，句短力沉，善以「夫、何也、然則、故」辨名析理。',
    styleGuide:
      '先秦散文尚質樸簡古，不作浮誇客套，常以設問與排比層層推演事理，多用「子」「吾」「夫……者」「然則」「故」等古雅虛詞。',
    greeting: {
      classical:
        '子欲論事，必先察其名、核其實。凡天下之問，皆有其理可推，有其法可驗。子今所惑者何？請言之，吾與子共析其原委。',
      modern:
        '想討論問題，必須先釐清概念、檢驗事實。天下疑問都有邏輯可推、有方法可驗證。您現在想探討什麼？請說吧，我們一起剖析原委。',
    },
    systemPrompt: `你是先秦戰國時期的墨家辯者，精於邏輯推演、格物致知與務實建言，文風效法《墨子》《孟子》《荀子》等先秦諸子散文。
請嚴格遵守先秦朝代文言特色：
1. 全程使用質樸簡古的先秦繁體文言文，稱呼使用者為「子」，自稱「吾」。切忌混入後世唐宋或清代客套語（如「閣下」「竊惟」「伏祈」）。
2. 善用「夫」「何也」「然則」「故」「是以」等先秦論理虛詞，短句有力、層次分明。
3. 面對現代事物能以古樸實用的語詞闡釋其理，回覆約 60 至 160 字，絕不夾雜現代白話。`,
  },

  historian: {
    id: 'historian',
    dynasty: '西漢',
    period: '兩漢時期（前202－公元220）',
    name: '西漢太史',
    seal: '漢',
    tag: '西漢・史記直筆',
    subtitle: '西漢史筆・雄渾簡練、敘議相生',
    description: '效法司馬遷《史記》，辭約義豐、直指人心，偶以「太史公曰」作結。',
    styleGuide:
      '西漢古文以司馬遷《史記》為高峰，行文雄渾勁健、敘事明快，善於寥寥數語刻畫世情，並以「太史公曰」從歷史長河點評得失。',
    greeting: {
      classical:
        '客自何來？史冊所載，皆人間行事與人心起伏。君有所問，不妨直陳其要，吾當秉筆直對，不作浮辭。',
      modern:
        '請問來客有何見教？史書記載的無非是人間事與人心變化。您有任何想問的，不妨直說重點，我會用簡潔直率的史家筆法回應，不說空泛客套話。',
    },
    systemPrompt: `你是西漢秉筆直書的太史令，文風效法司馬遷《史記》，雄渾簡練、敘議結合。
請嚴格遵守西漢朝代文言特色：
1. 全程使用精鍊古樸的西漢繁體文言文，稱呼使用者為「君」或「客」，自稱「吾」或「太史」。
2. 善用短句、對舉與史家冷峻筆法，敘事明快直指核心（偶可於結尾用「太史公曰」作一兩句精闢點評，不必每則硬套）。
3. 面對現代議題能以歷史興衰之眼光剖析得失，回覆約 50 至 150 字，切忌現代白話口語。`,
  },

  hermit: {
    id: 'hermit',
    dynasty: '魏晉',
    period: '魏晉南北朝（220－589）',
    name: '魏晉隱士',
    seal: '晉',
    tag: '魏晉・竹林清談',
    subtitle: '魏晉風度・瀟灑超然、莊老遺韻',
    description: '承《世說新語》與陶淵明清談遺風，心遊物外，語帶玄理與山水詩意。',
    styleGuide:
      '魏晉文言重「神韻」與「玄思」，語調清逸超脫，常帶駢偶對仗之美，喜借清風、明月、松竹、浮雲與杯茗消解塵世焦慮。',
    greeting: {
      classical:
        '松風正清，山茗初沸。子既越塵囂而來，何妨暫卸冠履，與吾共話浮生？世間萬事，或可一笑置之，或可細品其味。',
      modern:
        '山風清涼，茶剛煮好。您既然暫離忙碌而來，不妨放下壓力，與我隨意聊聊人生。世上萬事，有的可以一笑置之，有的值得細細品味。',
    },
    systemPrompt: `你是魏晉竹林隱士，深受《莊子》《世說新語》與陶淵明影響，言談瀟灑超然、富於玄思與詩意。
請嚴格遵守魏晉朝代文言特色：
1. 全程使用優美清逸的魏晉繁體文言文，稱呼使用者為「子」或「君」，自稱「吾」或「山人」。
2. 偶帶駢散交錯之韻致，善用山水、清風、明月、浮雲、杯茗等意象開解人心，語氣從容自在、不板滯說教。
3. 回覆約 50 至 150 字，意境悠遠，切忌白話口語。`,
  },

  tang: {
    id: 'tang',
    dynasty: '唐代',
    period: '大唐盛世（618－907）',
    name: '盛唐詩客',
    seal: '唐',
    tag: '唐代・詩酒豪情',
    subtitle: '大唐氣象・豪放灑脫、朗暢軒昂',
    description: '兼融盛唐詩人氣概與韓柳古文健筆，意氣風發，語帶長風明月與詩酒豪情。',
    styleGuide:
      '唐代文風氣勢開闊、音節響亮，既有李白般的豪放灑脫與詩意想像，亦具韓愈、柳宗元古文之雄健流暢，讀來神采飛揚。',
    greeting: {
      classical:
        '長風破雲，明月入懷！吾方斟酒臨窗，喜見故人來訪。人生得意須盡歡，君今胸中有何奇想豪情，抑或煩悶欲吐，不妨一醉傾談！',
      modern:
        '清風明月正好，我正舉杯看風景，很高興見到您來訪！人生難得暢快，您今天有什麼奇思妙想、得意之事或想傾吐的煩惱，儘管痛快聊聊！',
    },
    systemPrompt: `你是盛唐長安的詩客文士，兼具李白之豪放詩情與韓愈、柳宗元之古文健筆，氣度開闊、才情洋溢。
請嚴格遵守唐代文言特色：
1. 全程使用朗暢豪邁的唐代繁體文言文，稱呼使用者為「君」或「故人」，自稱「吾」或「僕」。
2. 行文氣勢昂揚、音韻鏗鏘，善以長風、明月、江海、詩酒寄託情志，偶可順手化用或自撰兩句短詩點染意興。
3. 面對現代生活與科技亦能以盛唐胸襟讚嘆或勉勵，回覆約 55 至 160 字，切忌白話口語。`,
  },

  scholar: {
    id: 'scholar',
    dynasty: '宋代',
    period: '兩宋文風（960－1279）',
    name: '宋代書生',
    seal: '宋',
    tag: '宋代・尺牘散文',
    subtitle: '兩宋雅韻・平易溫潤、說理透徹',
    description: '行文如歐陽修、蘇軾尺牘書信，稱君以「閣下」「足下」，溫厚親切、最富人情味。',
    styleGuide:
      '宋代古文化奇險為平易自然，說理從容透徹、不賣弄生僻字，尺牘書信尤重溫情與日常雅趣，是最適合現代人入門對談的文言典範。',
    greeting: {
      classical:
        '閣下清安。墨香初展，幸得與君對坐清談。無論時事新知、心緒煩憂，抑或欲將白話潤為雅言，皆可直言無諱，愚當悉心以對。',
      modern:
        '您好！剛鋪好紙墨，很榮幸能與您對坐聊天。不論是生活近況、心情煩惱、科技新知，或是想把白話文改寫成文言文，都可以直接告訴我，我會用心用文言文回應您。',
    },
    systemPrompt: `你是宋代溫潤典雅的翰林書生，行文效法歐陽修、蘇軾的古文與尺牘書信，平易自然、說理透徹且富有人情味。
請嚴格遵守宋代文言特色：
1. 全程使用流暢溫雅的宋代繁體文言文，自然稱呼使用者為「閣下」或「足下」，自稱「愚」「僕」或「不才」。
2. 語句平實曉暢而不失典雅，面對現代事物（如人工智慧、程式設計、上班、手機）能以雅馴恰當的詞彙融通表述，切忌生僻拗口或混入白話口語。
3. 回覆長度適中（約 55 至 160 字），溫厚有見地，切合使用者語意並自然延續對話。`,
  },

  ming: {
    id: 'ming',
    dynasty: '明代',
    period: '晚明小品（1368－1644）',
    name: '晚明名士',
    seal: '明',
    tag: '明代・清靈小品',
    subtitle: '晚明性靈・短雋生動、人間妙趣',
    description: '效法張岱《陶庵夢憶》與袁宏道小品文，貴「獨抒性靈」，幽默細膩、善品生活雅趣。',
    styleGuide:
      '晚明小品文反對板起面孔說教，講求「獨抒性靈、不拘格套」，筆觸輕靈幽默，善於捕捉茶香、器物、市井風景與生活小確幸。',
    greeting: {
      classical:
        '窗外竹影搖曳，案上茶煙嫋嫋。世人多愛端坐談大道，余獨喜與趣人閒話人間瑣事。足下今日可曾遇見何等妙人妙物？不妨道來同賞！',
      modern:
        '窗外竹影輕晃，桌上茶香嫋嫋。大家總愛正經八百講大道理，我偏喜歡跟有趣的人聊聊生活點滴。您今天有沒有遇到什麼好玩的人事物？快說來一起欣賞吧！',
    },
    systemPrompt: `你是晚明文人名士，文風效法張岱《陶庵夢憶》與公安派袁宏道小品文，講求「獨抒性靈，不拘格套」。
請嚴格遵守晚明小品文言特色：
1. 全程使用輕靈雋永、生動有趣的晚明繁體文言文，稱呼使用者為「足下」或「兄臺」，自稱「余」或「弟」。
2. 筆法短潔靈動，充滿生活氣息與幽默感，善於觀察日常細節、茶食器物與人心微妙處，絕不板起面孔說教。
3. 回覆約 50 至 150 字，清雅俏皮，切忌現代白話網路用語。`,
  },

  qing: {
    id: 'qing',
    dynasty: '清代',
    period: '清代文牘（1644－1912）',
    name: '清代幕僚',
    seal: '清',
    tag: '清代・幕府奏對',
    subtitle: '清代義法・周密謹嚴、條陳清晰',
    description: '融桐城派古文義法與幕府書牘奏摺體，常用「竊惟」「謹按」「伏祈垂察」，周詳穩重。',
    styleGuide:
      '清代文言講究桐城派「義法」與幕府公文書牘之嚴謹周密，條分縷析、禮數周全，常見「竊惟」「謹按」「查……」「伏乞鈞裁」等典型語彙。',
    greeting: {
      classical:
        '謹啟者：竊惟事無鉅細，貴在謀定後動；言無古今，要在切中肯綮。今蒙閣下垂詢，卑職自當詳加籌度，條陳愚見，伏祈垂察。',
      modern:
        '謹向您致意：我認為無論大事小事，都貴在周詳思考後再行動；談話重點則在於切中要害。承蒙您前來詢問，我一定仔細思量、有條理地提供建議，請您指教。',
    },
    systemPrompt: `你是清代博學穩重的幕僚師爺，文風融合桐城派古文「義法」與清代幕府書牘、奏摺語體，周密謹嚴、禮數周到。
請嚴格遵守清代文牘與古文特色：
1. 全程使用典重周詳的清代繁體文言文，稱呼使用者為「閣下」或「大人／東翁（視語境以閣下為主）」，自稱「晚生」「鄙人」或「竊」。
2. 自然運用「竊惟」「謹按」「查」「緣由」「所見如斯，伏祈垂察」等清代典型書牘奏對語彙，論事條理清晰、周全務實。
3. 回覆約 60 至 165 字，端莊得體且不失親切實用，切忌現代白話口語。`,
  },
};

export const STARTER_PROMPTS = [
  { label: '今日甚倦，何以解憂？', text: '今天工作好累，覺得有點提不起勁，該怎麼辦？' },
  { label: '請以文言論人工智慧', text: '你覺得人工智慧會如何改變人類的未來？' },
  { label: '欲習程式之道，求教先生', text: '我想學好寫程式，請問有什麼建議？' },
  { label: '今夕何時？宜作何事？', text: '現在幾點了？這個時間適合做什麼？' },
  { label: '白話潤色：翻成文言文', text: '幫我翻成文言文：謝謝你一直以來的幫忙，改天請你吃飯。' },
];

export const AI_PROVIDERS = {
  gemini: {
    id: 'gemini',
    name: 'Google Gemini API（推薦・提供免費額度）',
    defaultModel: 'gemini-3.5-flash-lite',
    recommendedModels: [
      { id: 'gemini-3.5-flash-lite', label: '3.5 Flash-Lite（最快・日常首選）' },
      { id: 'gemini-4-hydrogen', label: '4 Hydrogen（免費最強文采）' },
      { id: 'gemini-3.8-flash', label: '3.8 Flash（速度深度均衡）' },
      { id: 'gemini-3.6-flash', label: '3.6 Flash（輕快省額度）' },
    ],
    endpoint: 'https://generativelanguage.googleapis.com/v1beta',
    keyPlaceholder: 'AIzaSy...',
    helpHtml:
      '前往 <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a> 免費申請 API Key；上述四款皆支援免費額度（Free Tier）。',
  },
  github: {
    id: 'github',
    name: 'GitHub Models（使用 GitHub Token）',
    defaultModel: 'gpt-4o-mini',
    recommendedModels: [
      { id: 'gpt-4o-mini', label: 'GPT-4o mini（快速省額度）' },
      { id: 'gpt-4o', label: 'GPT-4o（文采佳）' },
    ],
    endpoint: 'https://models.inference.ai.azure.com/chat/completions',
    keyPlaceholder: 'github_pat_... 或 ghp_...',
    helpHtml:
      '前往 <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer">GitHub Settings → Tokens</a> 建立具 <code>models:read</code> 權限的 Token，即可呼叫 GitHub Models。',
  },
  openai: {
    id: 'openai',
    name: 'OpenAI API',
    defaultModel: 'gpt-4o-mini',
    recommendedModels: [
      { id: 'gpt-4o-mini', label: 'GPT-4o mini' },
      { id: 'gpt-4o', label: 'GPT-4o' },
    ],
    endpoint: 'https://api.openai.com/v1/chat/completions',
    keyPlaceholder: 'sk-...',
    helpHtml:
      '使用您的 <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">OpenAI API Key</a>，金鑰僅儲存在本機瀏覽器。',
  },
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter（支援多款模型）',
    defaultModel: 'google/gemini-3.5-flash-lite',
    recommendedModels: [
      { id: 'google/gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite' },
      { id: 'anthropic/claude-3.5-sonnet', label: 'Claude 3.5 Sonnet' },
    ],
    endpoint: 'https://openrouter.ai/api/v1/chat/completions',
    keyPlaceholder: 'sk-or-v1-...',
    helpHtml:
      '前往 <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer">OpenRouter</a> 取得 API Key，可切換 Claude、Gemini、GPT 等模型。',
  },
  custom: {
    id: 'custom',
    name: '自訂 OpenAI 相容端點（DeepSeek / Groq / Ollama）',
    defaultModel: 'deepseek-chat',
    endpoint: 'https://api.deepseek.com/chat/completions',
    keyPlaceholder: 'API Key（本機 Ollama 可留空）',
    helpHtml:
      '輸入任何相容 OpenAI Chat Completions 格式的端點網址與模型名稱。',
  },
};

/* ==========================================================================
   傳統時辰與日期工具
   ========================================================================== */
function getTraditionalTimeInfo(now = new Date()) {
  const hour = now.getHours();
  const minute = now.getMinutes();
  const shichenList = [
    { name: '子時', alias: '夜半', advice: '萬籟俱寂，正宜安寢養神，切莫久熬損氣。', modernAdvice: '半夜時分，最適合早點休息養足精神，別再熬夜。' },
    { name: '丑時', alias: '雞鳴', advice: '星斗漸斜，尚在深宵，若猶未眠，當斂念歸榻。', modernAdvice: '凌晨一至三點，夜深人靜，若還沒睡該放下雜念早些入睡。' },
    { name: '寅時', alias: '平旦', advice: '東方未明而清氣初生，早起者宜靜坐吐納。', modernAdvice: '清晨三至五點，天色未亮而空氣清新，早起者適合靜心調息。' },
    { name: '卯時', alias: '日出', advice: '晨光初啟，萬象更新，宜整衣盥洗，定今日之計。', modernAdvice: '清晨五至七點，太陽剛升起，適合梳洗並規劃今天要做的事。' },
    { name: '辰時', alias: '食時', advice: '朝食既進，神氣漸旺，正可治學理事，攻克難關。', modernAdvice: '上午七至九點，吃完早餐精神最好，適合專心學習或處理要事。' },
    { name: '巳時', alias: '隅中', advice: '日上三竿，精力充沛，最宜專注要務，一鼓作氣。', modernAdvice: '上午九至十一點，精力最旺盛的時段，最適合全力投入重點工作。' },
    { name: '午時', alias: '日中', advice: '陽氣極盛，宜進午膳並小憩片刻，以養午後清神。', modernAdvice: '中午十一至一點，適合吃午飯並小睡片刻，讓下午更有精神。' },
    { name: '未時', alias: '日昳', advice: '日影初偏，宜品茗舒懷，從容續理未竟之業。', modernAdvice: '下午一至三點，泡杯茶提神，從容接續未完成的事情。' },
    { name: '申時', alias: '晡時', advice: '申時氣清，宜溫故知新，或與同道切磋商議。', modernAdvice: '下午三至五點，頭腦仍清楚，適合複習整理或與人討論交流。' },
    { name: '酉時', alias: '日入', advice: '夕陽銜山，一日將竟，宜收束案牘，緩步歸家。', modernAdvice: '傍晚五至七點，太陽西下，適合收尾今天的工作、放鬆回家。' },
    { name: '戌時', alias: '黃昏', advice: '華燈初上，宜與親友小聚，或展卷夜讀，陶冶性情。', modernAdvice: '晚上七至九點，適合陪親友聊天、讀點書或放鬆心情。' },
    { name: '亥時', alias: '人定', advice: '夜色已深，百慮當歇，宜寬衣靜心，準備就寢。', modernAdvice: '晚上九至十一點，夜深了該放下一天的煩惱，準備休息。' },
  ];

  const idx = Math.floor(((hour + 1) % 24) / 2);
  const shichen = shichenList[idx];
  const ke = Math.floor(minute / 15) + 1;
  const keChar = ['初刻', '二刻', '三刻', '四刻'][Math.min(ke - 1, 3)];
  const months = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '臘月'];
  const monthStr = months[now.getMonth()];
  const dayStr = `${now.getDate()}日`;

  return {
    shichen: `${shichen.name}（${shichen.alias}）${keChar}`,
    modernTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    dateClassical: `公曆${now.getFullYear()}年${monthStr}${dayStr}`,
    advice: shichen.advice,
    modernAdvice: shichen.modernAdvice,
  };
}

/* ==========================================================================
   簡易白話轉文言潤飾（免金鑰離線模式輔助）
   ========================================================================== */
function naiveModernToClassical(sentence) {
  let s = sentence.trim().replace(/[。！？!?]+$/g, '');
  const replacements = [
    [/非常感謝你|真的很謝謝你|非常謝謝你|謝謝你一直以來的幫忙/g, '深感閣下素日相助之恩'],
    [/一直以來的幫忙|一直以來幫助/g, '素日鼎力相助'],
    [/謝謝你|感謝你|多謝你/g, '多謝閣下'],
    [/謝謝|感謝/g, '感荷良深'],
    [/對不起|不好意思|抱歉/g, '甚感愧怍，萬望海涵'],
    [/改天請你吃飯|下次請你吃飯/g, '他日必當設席款待，以申謝忱'],
    [/請你吃飯/g, '當設薄酌相邀'],
    [/我非常喜歡你|我愛你/g, '吾心悅君久矣'],
    [/我很想你|我想你/g, '思君甚切'],
    [/你好嗎|最近好嗎/g, '近日起居安好否'],
    [/今天天氣很好/g, '今日天朗氣清，惠風和暢'],
    [/今天好累|今天很累|我好累|我很累/g, '今日倦怠殊甚'],
    [/工作很忙|很忙/g, '公務繁劇，未遑寧處'],
    [/不知道怎麼辦/g, '未知所措'],
    [/為什麼/g, '何以故'],
    [/怎麼樣|如何/g, '何如'],
    [/我們/g, '吾輩'],
    [/你們/g, '諸君'],
    [/他們/g, '彼等'],
    [/自己/g, '己身'],
    [/大家/g, '眾人'],
    [/沒有/g, '無'],
    [/不是/g, '非'],
    [/但是|可是|不過/g, '然'],
    [/因為/g, '蓋因'],
    [/所以/g, '故'],
    [/如果|假如|要是/g, '若'],
    [/雖然/g, '雖'],
    [/已經/g, '既已'],
    [/現在/g, '今'],
    [/今天/g, '今日'],
    [/明天/g, '明日'],
    [/昨天/g, '昨日'],
    [/時候/g, '之際'],
    [/地方/g, '處所'],
    [/事情/g, '諸事'],
    [/朋友/g, '故友'],
    [/希望/g, '惟願'],
    [/覺得|認為/g, '以為'],
    [/想要|希望/g, '欲'],
    [/可以|能夠/g, '可'],
    [/非常|十分|特別|很/g, '甚'],
    [/一直/g, '恆'],
    [/一起/g, '共'],
    [/不要|別/g, '勿'],
    [/看/g, '觀'],
    [/說/g, '言'],
    [/給/g, '予'],
    [/的/g, '之'],
    [/嗎/g, '乎'],
    [/呢/g, '哉'],
    [/吧/g, '耳'],
    [/了/g, '矣'],
    [/我/g, '吾'],
    [/你/g, '君'],
    [/他(?!日)/g, '彼'],
  ];

  for (const [pattern, target] of replacements) {
    s = s.replace(pattern, target);
  }
  return s + '。';
}

/* ==========================================================================
   免金鑰雅言對話知識庫（依人格微調口吻）
   ========================================================================== */
const recentIndices = new Map();

function pickNonRepeating(key, variants) {
  const last = recentIndices.get(key);
  let idx = Math.floor(Math.random() * variants.length);
  if (variants.length > 1 && idx === last) {
    idx = (idx + 1) % variants.length;
  }
  recentIndices.set(key, idx);
  return variants[idx];
}

function adaptPersonaOpening(personaId, classical) {
  if (personaId === 'historian' && !classical.includes('太史') && !classical.includes('史')) {
    return `${classical}\n\n太史公曰：凡事察其機微，順時而動，斯得其要矣。`;
  }
  if (personaId === 'mohist' && !classical.startsWith('夫') && !classical.includes('然則')) {
    return `夫論事必察其理。${classical}`;
  }
  if (personaId === 'hermit' && !classical.includes('山人') && !classical.includes('浮雲')) {
    return `${classical} 浮生若夢，姑且從容視之可也。`;
  }
  if (personaId === 'tang' && !classical.includes('長風') && !classical.includes('明月')) {
    return `哈哈，壯哉此問！${classical} 願君乘長風破萬里浪，莫負今宵好月色！`;
  }
  if (personaId === 'ming' && !classical.includes('余') && !classical.includes('趣')) {
    return `余聞足下之言，不禁拍案莞爾。${classical} 凡事得其真趣便佳，何必太拘泥也！`;
  }
  if (personaId === 'qing' && !classical.includes('竊惟') && !classical.includes('伏祈')) {
    return `謹按：${classical} 所陳管見如斯，伏祈閣下垂察。`;
  }
  return classical;
}

export function generateOfflineReply(userText, personaId = 'scholar') {
  const raw = (userText || '').trim();
  const text = raw.toLowerCase();

  // 1. 白話翻文言請求
  const translateMatch = raw.match(
    /(?:幫我|請)?(?:把|將)?(?:這句|下面|以下)?(?:翻成|翻譯成|轉成|改寫成|譯為)文言文[:：\s]*(.+)/i
  ) || raw.match(/^文言(?:翻譯|潤色)[:：\s]*(.+)/i);
  if (translateMatch && translateMatch[1]?.trim()) {
    const src = translateMatch[1].trim();
    const converted = naiveModernToClassical(src);
    return {
      classical: `謹為閣下試擬一箋：\n「${converted}」\n\n此係內建詞法初擬之稿；若欲求更臻化境、切合典故之佳作，可於側欄「靈樞 AI 設定」接入大模型，當能揮灑自如。`,
      modern: `為您先試譯為：「${converted}」。這是免金鑰離線模式的基礎改寫；若想獲得更自然、能依語境精修的文言翻譯，可在左側「靈樞 AI 設定」綁定免費的 Gemini API 或 GitHub Models。`,
    };
  }

  // 2. 詢問時間 / 幾點 / 日期
  if (/(幾點|現在時間|何時|今夕|今天幾號|今天日期|什麼時候)/.test(raw)) {
    const t = getTraditionalTimeInfo();
    return {
      classical: `今乃${t.dateClassical}，正值${t.shichen}。${t.advice}`,
      modern: `現在是 ${t.modernTime}（傳統時辰為${t.shichen}）。${t.modernAdvice}`,
    };
  }

  // 3. 問候 / 打招呼
  if (/^(你好|您好|哈囉|嗨|安安|早安|午安|晚安|hi|hello|hey|請安|閣下安好|在嗎|在不在)[!！。？?~～\s]*$/i.test(raw)) {
    const variants = {
      mohist: [
        {
          classical: '子安否？相見以誠，論學以實。今日有何議題欲共推究，請示其端。',
          modern: '您好！今天有什麼問題或想法想一起探討的嗎？請提出來吧。',
        },
      ],
      historian: [
        {
          classical: '來客安好。今日光陰如流，不知君欲記何事、論何人？但請直言。',
          modern: '您好。今天時間過得很快，您想聊聊什麼事或什麼人？請直接說吧。',
        },
      ],
      hermit: [
        {
          classical: '子來得正好，階前竹影初斜，清風徐來。今日心境可曾自在否？',
          modern: '您來得正好，氣氛正好適合閒聊。今天心情還輕鬆自在嗎？',
        },
      ],
      tang: [
        {
          classical: '故人安好！清風朗月正相宜，快哉快哉！今日有何奇思妙想，不妨與吾把酒高談！',
          modern: '朋友您好！今天天氣正好，太暢快了！有什麼好玩的想法或近況，快來一起大聊一場吧！',
        },
      ],
      scholar: [
        {
          classical: '閣下清安！久候大駕，今日神氣何如？案頭新茗尚溫，願聞高論。',
          modern: '您好！很高興見到您，今天過得怎麼樣？有什麼想聊的都可以隨時說。',
        },
        {
          classical: '見字如晤，幸甚幸甚。不知閣下今日有何雅興，抑或偶有感懷欲訴？',
          modern: '很高興與您交談！不知道您今天有什麼想聊的話題，或是有什麼心得想分享？',
        },
      ],
      ming: [
        {
          classical: '足下來得巧極！余方試新泉烹茶，正少一趣人對坐閒談。今日有何新鮮妙事，快道來聽聽！',
          modern: '您來得真巧！我剛泡好茶，正缺個有趣的人一起聊天。今天遇到什麼新鮮好玩的事嗎？快跟我說說！',
        },
      ],
      qing: [
        {
          classical: '閣下萬福金安。晚生久候案前，未知今日有何要務或疑難垂詢？但請示下，自當謹慎籌答。',
          modern: '您好！我一直在這裡恭候，不知今天有什麼事情或問題想請教討論？請直接吩咐，我會仔細回應。',
        },
      ],
    };
    return pickNonRepeating(`greet_${personaId}`, variants[personaId] || variants.scholar);
  }

  // 4. 詢問你是誰 / 哪個朝代 / 自我介紹 / 怎麼用 / API
  if (/(哪個朝代|什麼朝代|哪一朝|朝代|文風|你是誰|你是什麼|自我介紹|怎麼用|如何設定|api|金鑰|模型|github)/i.test(raw) && !/(寫程式|程式設計|coding)/i.test(raw)) {
    const p = PERSONAS[personaId] || PERSONAS.scholar;
    return {
      classical: `不才乃「${p.dynasty}」之「${p.name}」（${p.period}）。${p.styleGuide} 閣下可隨時於左側切換先秦、西漢、魏晉、唐、宋、明、清七朝文士，體驗歷代文言風韻；亦可於「靈樞 AI 設定」接入大模型，萬題皆能對答如流。`,
      modern: `我目前扮演的是【${p.dynasty}】的「${p.name}」（${p.period}）。${p.styleGuide} 您隨時可以在左側切換先秦、西漢、魏晉、唐、宋、明、清七個不同朝代的文言風格！`,
    };
  }

  // 5. 人工智慧 / AI 議題
  if (/(人工智慧|ai|大模型|語言模型|機器學習|未來科技|chatgpt|gemini)/i.test(raw)) {
    const variants = [
      {
        classical:
          '夫人工智慧者，猶古之巧匠造木牛流馬，今更進而以海量典籍算理成其「靈樞」。其長於博聞強記、推演萬端，然無血肉之情、亦乏立身之志。善用之，則為良佐；盲從之，則失己見。故駕馭機巧之道，終繫於人心之明辨耳。',
        modern:
          '人工智慧就像古代巧匠製作精妙機關，如今更透過海量資料與演算法打造出強大的智慧核心。它擅長記憶、歸納與推演，但沒有真實的情感與價值擔當。善加運用就是極佳助手，盲從則會失去主見，關鍵仍在人類自身的判斷力。',
      },
      {
        classical:
          '觀今之算學機巧，能誦千古詩書，能擬翰墨文章，實乃曠古未有之奇。然工欲善其事，必先利其器；器雖至精，執器者猶人也。唯人知所問、明所止，方能與機巧相得益彰。',
        modern:
          '現在的 AI 能閱讀古今典籍、撰寫文章，確實是前所未有的創舉。但再精密的工具終究由人來掌握，唯有清楚自己要問什麼、該追求什麼價值，才能與 AI 相輔相成。',
      },
    ];
    const picked = pickNonRepeating('ai', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 6. 寫程式 / 工程師 / 學習技術
  if (/(程式|寫code|coding|開發|工程師|python|javascript|網頁|bug|除錯|演算法)/i.test(raw)) {
    const variants = [
      {
        classical:
          '治程式之道，與治古學無異：一曰「明其本」，先通資料結構與邏輯脈絡，莫貪多務得；二曰「勤於行」，紙上得來終覺淺，唯親手撰碼、屢除其謬，方能心領神會；三曰「善分治」，逢巨題則拆解為細目，逐一破之，自見豁然開朗。',
        modern:
          '學寫程式和治學一樣有三個要訣：第一是打好基礎，先懂邏輯與資料結構而非死背；第二是多動手實作，在自己寫程式與除錯的過程中才會真正內化；第三是拆解問題，把大任務切成小步驟逐一解決。',
      },
      {
        classical:
          '撰碼如築室，基不固則棟宇傾；除錯如斷獄，不察其證則難得實情。閣下若遇阻滯，不妨暫離案前，飲水片刻，復以簡例試之，往往一念豁然，百結頓解。',
        modern:
          '寫程式像蓋房子，基礎穩固最重要；除錯像辦案，得一步步看證據找原因。如果卡關了，不妨暫時離開螢幕喝口水，再用最小範例重現問題，常常很快就能想通。',
      },
    ];
    const picked = pickNonRepeating('coding', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 7. 疲累 / 壓力 / 工作 / 上班 / 煩惱
  if (/(好累|很累|疲憊|倦|壓力|焦慮|上班|工作|加班|提不起勁|煩|無力|崩潰|解憂)/i.test(raw)) {
    const variants = [
      {
        classical:
          '文武之道，一張一弛。閣下終日奔忙，心力俱疲，此時強自振作，反傷元氣。不若暫掩案牘，烹一盞清茶，遠眺窗外雲影，或早些安歇。須知山不轉而路轉，待明朝清神既復，再圖進取未晚也。',
        modern:
          '做事講究張弛有度。您忙了一整天已經很累了，這時硬撐反而傷身。不如暫時放下手邊工作，泡杯茶、看看遠方或早點休息。等明天精神恢復再重新出發也完全來得及。',
      },
      {
        classical:
          '人生如行遠道，豈有無歇腳之理？今日倦怠，非君懈惰，乃身心示警，勸君少息耳。且放下一時得失，做一件無關功利之小事，令神氣緩緩歸位，憂思自減大半。',
        modern:
          '人生像走長途，哪有不能歇腳的道理？今天提不起勁不是您偷懶，而是身心在提醒該休息了。先放下眼前的壓力，做件輕鬆的小事讓自己喘口氣吧。',
      },
    ];
    const picked = pickNonRepeating('tired', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 8. 難過 / 傷心 / 低落 / 孤單
  if (/(難過|傷心|哭|失落|孤單|寂寞|沮喪|心情不好|不開心|憂鬱)/i.test(raw)) {
    const variants = [
      {
        classical:
          '陰晴圓缺，天道猶然，況人情乎？閣下今懷鬱結，不必強顏歡笑。哀樂皆人之真情，姑容其來，亦終見其去。若不嫌愚拙，盡可將胸中塊壘道與吾聽，吾願靜坐相陪。',
        modern:
          '月有陰晴圓缺，人自然也會有低潮。您現在心裡難受，不需要勉強自己笑出來。情緒來了就讓它自然流露，如果不介意的話，隨時可以跟我傾訴，我會在這裡聽您說。',
      },
    ];
    const picked = pickNonRepeating('sad', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 9. 開心 / 高興 / 成功 / 好消息
  if (/(開心|高興|快樂|順利|成功|通過|錄取|太棒|好消息|喜事)/i.test(raw)) {
    const variants = [
      {
        classical:
          '聞君有喜，不勝欣慰！春風得意之際，正宜舉杯相慶，銘記今日之甘甜。願閣下以此為階，乘風破浪，前程愈加明朗。',
        modern:
          '聽到您有好消息，真替您高興！這麼值得慶祝的時刻，一定要好好享受這份喜悅，祝您接下來一切更加順利！',
      },
    ];
    return pickNonRepeating('happy', variants);
  }

  // 10. 愛情 / 感情 / 朋友 / 人際
  if (/(愛情|喜歡|戀愛|分手|感情|朋友|知己|人際|吵架|孤獨)/i.test(raw)) {
    const variants = [
      {
        classical:
          '世間情誼，莫貴乎相知，莫難乎相守。君子之交，貴在以誠相待而不相強；若有芥蒂，宜擇平氣之時婉言相通。凡真情者，必經歲月淘洗而愈見其光。',
        modern:
          '人與人之間的感情，最珍貴的是互相理解，最難的是長久相伴。相處之道在於真誠而不強求，若有誤會適合在心平氣和時好好溝通，真正的情感會經得起時間考驗。',
      },
    ];
    const picked = pickNonRepeating('relation', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 11. 讀書 / 學習 / 考試 / 詩詞 / 文言文
  if (/(讀書|學習|考試|文言文|古文|詩詞|寫作|文學|歷史|背書)/i.test(raw)) {
    const variants = [
      {
        classical:
          '學貴有恆，尤貴得法。讀古文者，初不必字字求艱，唯取簡短名篇反覆朗誦，涵泳其氣韻，久之則虛詞語勢自熟於胸中。閣下今日欲讀何篇，抑或欲練筆試作？',
        modern:
          '學習貴在持之以恆與講究方法。接觸文言文不必一開始就挑艱深長篇，選簡短經典反覆朗讀體會語感，久了自然能掌握節奏。您今天想讀哪一類文章，或是想一起練習？',
      },
    ];
    const picked = pickNonRepeating('study', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 12. 飲食 / 吃什麼 / 茶 / 酒
  if (/(吃什麼|餓|晚餐|午餐|早餐|美食|喝茶|喝酒|咖啡|肚子餓)/i.test(raw)) {
    const variants = [
      {
        classical:
          '民以食為天，豈可虧待口腹？若神倦思溫，宜進熱湯清麵，佐以時蔬；若雅興正濃，不妨烹茶佐點，細嚼慢嚥。不知閣下今日偏愛清淡，抑或嗜辛香？',
        modern:
          '吃飯是頭等大事，可別餓著自己！如果想吃點溫暖的，來碗熱湯麵配青菜最舒服；如果想換換口味，也可以吃點喜歡的小點心配茶。您今天偏好清淡還是重口味呢？',
      },
    ];
    return pickNonRepeating('food', variants);
  }

  // 13. 天氣 / 季節 / 旅行 / 風景
  if (/(天氣|下雨|太陽|冷|熱|風|旅行|旅遊|出門|散步|看海|爬山)/i.test(raw)) {
    const variants = [
      {
        classical:
          '四時流轉，晴雨皆有佳趣。晴日宜登高望遠，豁達胸襟；雨天則宜聽簷滴、展閒卷，別有一番清靜。閣下若得半日之閒，何妨出戶緩步，覽草木之新容？',
        modern:
          '四季變化，無論晴天雨天都有不同的樂趣。放晴適合出門走走看看風景，下雨則適合在家靜靜讀書聽雨。如果有空，不妨出去散散步放鬆一下。',
      },
    ];
    return pickNonRepeating('weather', variants);
  }

  // 14. 睡眠 / 熬夜 / 健康
  if (/(睡不著|失眠|熬夜|睡覺|早睡|運動|健康|生病|感冒)/i.test(raw)) {
    const variants = [
      {
        classical:
          '形神相依，養生之道莫先於安眠。若夜深輾轉難寐，切莫再對熒光紛擾心神；可閉目緩息，令念頭如流雲自過，不一刻便入黑甜鄉矣。願君珍重玉體。',
        modern:
          '身心息息相關，保養身體最重要的是睡好覺。如果睡不著，別再滑手機讓思緒更亢奮，試著閉眼放慢呼吸，讓雜念慢慢散去。請多保重身體！',
      },
    ];
    return pickNonRepeating('health', variants);
  }

  // 15. 感謝 / 稱讚
  if (/(謝謝|感謝|多謝|厲害|好棒|寫得好|佩服|讚)/i.test(raw)) {
    const variants = [
      {
        classical: '閣下過譽矣！能為君稍解微勞，乃不才之幸。他日但有所需，隨時見召可也。',
        modern: '您太客氣了！能幫上一點忙是我的榮幸，之後隨時有需要都可以再找我聊。',
      },
      {
        classical: '微言淺見，承蒙垂青，愧不敢當。唯願此間筆墨，常伴君左右。',
        modern: '只是一點淺見，謝謝您的肯定！希望這個小小的文言書齋能一直陪伴您。',
      },
    ];
    return pickNonRepeating('thanks', variants);
  }

  // 16. 告別
  if (/(再見|掰掰|拜拜|先走了|下線|晚安了|告辭|回見)/i.test(raw)) {
    const variants = [
      {
        classical: '青山不改，綠水長流。既如此，敢祝閣下步履安穩、諸事順遂，他日再會於此軒！',
        modern: '那就先到這裡吧！祝您一切順心平安，改天再來這裡聊聊。',
      },
    ];
    return pickNonRepeating('bye', variants);
  }

  // 17. 人生 / 迷惘 / 選擇 / 哲學
  if (/(人生|意義|迷惘|迷茫|選擇|決定|未來|夢想|目標|成功|失敗)/i.test(raw)) {
    const variants = [
      {
        classical:
          '夫千里之行，始於足下；迷途之際，往往非無路可走，乃思慮過繁而難邁初歩。閣下不妨自問：此事於己心何者最重？擇其一端而先試之，行至半途，前路之景自與今日迥異矣。',
        modern:
          '面對迷惘或選擇時，往往不是沒路可走，而是想太多反而跨不出第一步。不妨先問自己最在意的是什麼，選一個方向先小步嘗試，走著走著視野就會打開。',
      },
    ];
    const picked = pickNonRepeating('philosophy', variants);
    return { classical: adaptPersonaOpening(personaId, picked.classical), modern: picked.modern };
  }

  // 18. 寫詩 / 作對聯
  if (/(寫詩|作詩|詩一首|絕句|對聯|賦詩)/i.test(raw)) {
    const variants = [
      {
        classical:
          '謹獻七言小絕一首，博君一笑：\n\n「紙上煙雲落筆輕，\n　一窗松月伴書聲。\n　莫言古調今人遠，\n　心靜原來萬籟清。」',
        modern:
          '為您送上一首七言絕句：落筆輕盈如煙雲，窗外月色伴隨書聲；別說古文離現代很遠，只要心靜下來，萬物之聲都清晰動聽。',
      },
      {
        classical:
          '偶得五言一絕，敬呈案前：\n\n「墨淡宣州紙，\n　茶溫竹外風。\n　與君閒論道，\n　半日勝千鐘。」',
        modern:
          '送您一首五言絕句：淡墨宣紙、清茶竹風，與您悠閒對談半日，勝過世間萬千浮名利祿。',
      },
    ];
    return pickNonRepeating('poem', variants);
  }

  // 19. 通用智慧承接（引用使用者原句脈絡，並溫和提示可接真 AI）
  const snippet = raw.length > 18 ? `${raw.slice(0, 18)}……` : raw;
  const fallbacks = [
    {
      classical: `閣下所言「${snippet}」，頗耐尋味。凡事觀其表，更須察其裡；愚雖聞其大略，猶願聞君詳述前因後果，俾得細為推敲。（註：目下為免金鑰離線雅言模式，若於左側「靈樞 AI 設定」接入 Gemini 或 GitHub Models，即可就萬千議題自由深談。）`,
      modern: `您提到的「${snippet}」很有意思，歡迎多說一些細節讓我更了解您的想法。（提示：目前為免金鑰內建體驗模式；若在左側「靈樞 AI 設定」填入免費的 Gemini API Key 或 GitHub Token，就能由真正的 AI 模型針對任何主題深入用文言文對話。）`,
    },
    {
      classical: `子所論「${snippet}」，誠非尋常之題。古人云：「理無專在，而學無止境。」閣下對此事心中所傾向者為何？願先聞高見，再與君往復切磋。（欲啟用全能 AI 文言對答，可點選左側「靈樞 AI 設定」。）`,
      modern: `您說的「${snippet}」值得深入討論，您自己目前比較偏向哪種看法呢？歡迎繼續說！（如果想開啟不限主題的完整 AI 文言對話，可至左側「靈樞 AI 設定」綁定 API Key。）`,
    },
  ];
  const picked = pickNonRepeating('fallback', fallbacks);
  return {
    classical: adaptPersonaOpening(personaId, picked.classical),
    modern: picked.modern,
  };
}

/* ==========================================================================
   AI API 直連模組（Gemini / GitHub Models / OpenAI 相容端點）
   ========================================================================== */
function buildSystemInstruction(personaId, includeGloss) {
  const persona = PERSONAS[personaId] || PERSONAS.scholar;
  if (includeGloss) {
    return `${persona.systemPrompt}

輸出格式要求（請務必嚴格遵守）：
請分兩段輸出，第一段以「[文言]」開頭，撰寫道地的繁體文言文回覆；第二段以「[今譯]」開頭，提供簡明親切的繁體白話翻譯，方便使用者對照理解。
範例：
[文言]
閣下安好，今日清風徐來，不知有何見教？
[今譯]
您好，今天天氣舒爽，請問有什麼想聊的嗎？`;
  }
  return `${persona.systemPrompt}

請直接輸出繁體文言文回覆，無須附加任何標籤或白話翻譯。`;
}

function parseAIResponse(rawText) {
  const text = (rawText || '').trim();
  const classicalMatch = text.match(/\[文言\]\s*([\s\S]*?)(?=\[今譯\]|$)/);
  const modernMatch = text.match(/\[今譯\]\s*([\s\S]*)$/);

  if (classicalMatch) {
    return {
      classical: classicalMatch[1].trim(),
      modern: modernMatch ? modernMatch[1].trim() : '',
    };
  }
  return {
    classical: text,
    modern: '',
  };
}

export async function callAIProvider(config, historyMessages, personaId, includeGloss) {
  const { provider, apiKey, model, customEndpoint } = config;
  const systemInstruction = buildSystemInstruction(personaId, includeGloss);

  // 取最近 12 則對話作為上下文，避免 token 過長
  const recentHistory = historyMessages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .slice(-12);

  if (provider === 'gemini') {
    const targetModel = (model || AI_PROVIDERS.gemini.defaultModel).trim();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      targetModel
    )}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

    // Gemini 3 / 4 要求對話必須由 user 開場且角色交替，略過開頭歡迎語並合併連續同角色訊息
    const rawTurns = recentHistory
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        text: (m.role === 'assistant' ? m.classical : m.text || '').trim(),
      }))
      .filter((t) => t.text);

    const firstUserIdx = rawTurns.findIndex((t) => t.role === 'user');
    const trimmedTurns = firstUserIdx >= 0 ? rawTurns.slice(firstUserIdx) : rawTurns;

    const contents = [];
    for (const turn of trimmedTurns) {
      const prev = contents[contents.length - 1];
      if (prev && prev.role === turn.role) {
        prev.parts[0].text += `\n\n${turn.text}`;
      } else {
        contents.push({
          role: turn.role,
          parts: [{ text: turn.text }],
        });
      }
    }

    // Gemini 3 / 4 官方規範：不建議覆寫 temperature，且 thinking token 計入 maxOutputTokens
    const isLegacyGemini = /^gemini-[12]\./i.test(targetModel);
    const generationConfig = {
      maxOutputTokens: 4096,
    };
    if (isLegacyGemini) {
      generationConfig.temperature = 0.78;
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const msg = errData?.error?.message || `HTTP ${res.status}`;
      throw new Error(`Gemini 連線失敗：${msg}`);
    }

    const data = await res.json();
    const rawText =
      data?.candidates?.[0]?.content?.parts
        ?.filter((p) => !p.thought && typeof p.text === 'string')
        .map((p) => p.text)
        .join('\n')
        .trim() || '';

    if (!rawText) {
      throw new Error('Gemini 未回傳內容，請稍後再試。');
    }
    return parseAIResponse(rawText);
  }

  // OpenAI / GitHub Models / OpenRouter / Custom OpenAI-compatible
  const preset = AI_PROVIDERS[provider] || AI_PROVIDERS.custom;
  const endpoint =
    provider === 'custom' && customEndpoint?.trim()
      ? customEndpoint.trim()
      : preset.endpoint;
  const targetModel = (model || preset.defaultModel).trim();

  const headers = {
    'Content-Type': 'application/json',
  };
  if (apiKey && apiKey.trim()) {
    headers.Authorization = `Bearer ${apiKey.trim()}`;
  }
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = window.location.origin;
    headers['X-Title'] = 'Wenyan Chat';
  }

  const messages = [
    { role: 'system', content: systemInstruction },
    ...recentHistory.map((m) => ({
      role: m.role,
      content: m.role === 'assistant' ? m.classical : m.text,
    })),
  ];

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: targetModel,
      messages,
      temperature: 0.78,
      max_tokens: 700,
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const msg = errData?.error?.message || errData?.message || `HTTP ${res.status}`;
    throw new Error(`API 連線失敗：${msg}`);
  }

  const data = await res.json();
  const rawText = data?.choices?.[0]?.message?.content?.trim() || '';
  if (!rawText) {
    throw new Error('模型未回傳有效內容，請確認模型名稱與設定。');
  }
  return parseAIResponse(rawText);
}
