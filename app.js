import {
  PERSONAS,
  STARTER_PROMPTS,
  AI_PROVIDERS,
  generateOfflineReply,
  callAIProvider,
} from './wenyan-engine.js';

const STORAGE_KEYS = {
  PREFS: 'wenyan_chat_prefs_v1',
  API: 'wenyan_chat_api_v1',
  MESSAGES: 'wenyan_chat_messages_v1',
};

/* ==========================================================================
   Application State
   ========================================================================== */
const defaultPrefs = {
  theme: 'light',
  personaId: 'scholar',
  showGloss: true,
  autoSpeak: false,
};

const defaultApiConfig = {
  enabled: false,
  provider: 'gemini',
  apiKey: '',
  model: AI_PROVIDERS.gemini.defaultModel,
  customEndpoint: '',
};

let prefs = loadJSON(STORAGE_KEYS.PREFS, defaultPrefs);
let apiConfig = loadJSON(STORAGE_KEYS.API, defaultApiConfig);
let messages = loadJSON(STORAGE_KEYS.MESSAGES, []);
let isSending = false;
let activeSpeakingBtn = null;
let recognition = null;
let isRecording = false;

/* ==========================================================================
   DOM Elements
   ========================================================================== */
const els = {
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  menuBtn: document.getElementById('menu-btn'),
  sidebarCloseBtn: document.getElementById('sidebar-close-btn'),

  personaList: document.getElementById('persona-list'),
  starterList: document.getElementById('starter-list'),

  engineDot: document.getElementById('engine-dot'),
  engineStatusText: document.getElementById('engine-status-text'),
  engineStatusSub: document.getElementById('engine-status-sub'),
  openSettingsBtn: document.getElementById('open-settings-btn'),

  toggleGloss: document.getElementById('toggle-gloss'),
  toggleAutoSpeak: document.getElementById('toggle-autospeak'),

  currentPersonaTitle: document.getElementById('current-persona-title'),
  currentPersonaSub: document.getElementById('current-persona-sub'),
  dynastyBadge: document.getElementById('dynasty-badge'),
  dynastyPeriod: document.getElementById('dynasty-period'),
  dynastyGuide: document.getElementById('dynasty-guide'),

  themeBtn: document.getElementById('theme-btn'),
  exportBtn: document.getElementById('export-btn'),
  resetBtn: document.getElementById('reset-btn'),

  chatScroll: document.getElementById('chat-scroll'),
  chatContainer: document.getElementById('chat-container'),

  composerForm: document.getElementById('composer-form'),
  composerInput: document.getElementById('composer-input'),
  micBtn: document.getElementById('mic-btn'),
  sendBtn: document.getElementById('send-btn'),
  composerModeHint: document.getElementById('composer-mode-hint'),

  // Modal
  modalBackdrop: document.getElementById('settings-modal'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  providerSelect: document.getElementById('provider-select'),
  providerHelp: document.getElementById('provider-help'),
  apiKeyInput: document.getElementById('api-key-input'),
  modelInput: document.getElementById('model-input'),
  modelPresets: document.getElementById('model-presets'),
  customEndpointField: document.getElementById('custom-endpoint-field'),
  customEndpointInput: document.getElementById('custom-endpoint-input'),
  modalStatus: document.getElementById('modal-status'),
  clearKeyBtn: document.getElementById('clear-key-btn'),
  testApiBtn: document.getElementById('test-api-btn'),
  saveApiBtn: document.getElementById('save-api-btn'),

  installAppWrap: document.getElementById('install-app-wrap'),
  installAppBtn: document.getElementById('install-app-btn'),

  toast: document.getElementById('toast'),
};

let deferredInstallPrompt = null;

/* ==========================================================================
   Storage & Utilities
   ========================================================================== */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback)) {
      return Array.isArray(parsed) ? parsed : structuredClone(fallback);
    }
    return { ...fallback, ...parsed };
  } catch {
    return structuredClone(fallback);
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

function formatTime(ts) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('visible');
  }, 2400);
}

function isLiveAIConfigured() {
  if (!apiConfig.enabled) return false;
  if (apiConfig.provider === 'custom') {
    return Boolean(apiConfig.customEndpoint?.trim() && apiConfig.model?.trim());
  }
  return Boolean(apiConfig.apiKey?.trim());
}

/* ==========================================================================
   Theme & Sidebar
   ========================================================================== */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', prefs.theme);
  const label = els.themeBtn.querySelector('.btn-label');
  if (label) {
    label.textContent = prefs.theme === 'dark' ? '宣紙日間' : '墨硯夜間';
  }
  els.themeBtn.setAttribute(
    'aria-label',
    prefs.theme === 'dark' ? '切換至宣紙亮色主題' : '切換至墨硯深色主題'
  );
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', prefs.theme === 'dark' ? '#1C1A17' : '#F5EFE4');
  }
}

function toggleSidebar(open) {
  const shouldOpen = typeof open === 'boolean' ? open : !els.sidebar.classList.contains('open');
  els.sidebar.classList.toggle('open', shouldOpen);
  els.sidebarBackdrop.classList.toggle('open', shouldOpen);
}

/* ==========================================================================
   Render Personas, Starters, Engine Status
   ========================================================================== */
function renderPersonas() {
  els.personaList.innerHTML = '';
  Object.values(PERSONAS).forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `persona-btn${p.id === prefs.personaId ? ' active' : ''}`;
    btn.dataset.personaId = p.id;

    const seal = document.createElement('span');
    seal.className = 'persona-seal';
    seal.textContent = p.seal;

    const meta = document.createElement('span');
    meta.className = 'persona-meta';

    const nameRow = document.createElement('span');
    nameRow.className = 'persona-name';
    nameRow.textContent = p.name;

    const tag = document.createElement('span');
    tag.className = 'persona-tag';
    tag.textContent = p.tag;
    nameRow.appendChild(tag);

    const desc = document.createElement('p');
    desc.className = 'persona-desc';
    desc.textContent = p.description;

    meta.appendChild(nameRow);
    meta.appendChild(desc);
    btn.appendChild(seal);
    btn.appendChild(meta);

    btn.addEventListener('click', () => selectPersona(p.id));
    els.personaList.appendChild(btn);
  });

  const active = PERSONAS[prefs.personaId] || PERSONAS.scholar;
  els.currentPersonaTitle.textContent = active.name;
  els.currentPersonaSub.textContent = active.subtitle;
  if (els.dynastyBadge) els.dynastyBadge.textContent = active.dynasty;
  if (els.dynastyPeriod) els.dynastyPeriod.textContent = active.period;
  if (els.dynastyGuide) els.dynastyGuide.textContent = active.styleGuide;
}

function renderStarters() {
  els.starterList.innerHTML = '';
  STARTER_PROMPTS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'starter-btn';
    btn.textContent = item.label;
    btn.title = item.text;
    btn.addEventListener('click', () => {
      toggleSidebar(false);
      els.composerInput.value = item.text;
      autoResizeInput();
      handleSend();
    });
    els.starterList.appendChild(btn);
  });
}

function renderEngineStatus() {
  const live = isLiveAIConfigured();
  els.engineDot.classList.toggle('ai-connected', live);

  if (live) {
    const preset = AI_PROVIDERS[apiConfig.provider] || AI_PROVIDERS.custom;
    els.engineStatusText.textContent = `已直連 AI 模型`;
    els.engineStatusSub.textContent = `${preset.name.split('（')[0]} · ${apiConfig.model}`;
    els.openSettingsBtn.textContent = '調整靈樞 AI 設定';
    els.composerModeHint.textContent = `目前模式：${apiConfig.model}（直連 AI）`;
  } else {
    els.engineStatusText.textContent = '免金鑰雅言模式';
    els.engineStatusSub.textContent = '內建即時運作，可接入 Gemini / GitHub Models 解鎖全能 AI 對話。';
    els.openSettingsBtn.textContent = '接入 AI 模型（選填）';
    els.composerModeHint.textContent = '目前模式：免金鑰內建雅言（可隨時於左側接入免費 AI API）';
  }
}

/* ==========================================================================
   Speech Synthesis (朗讀文言文) & Speech Recognition (語音輸入)
   ========================================================================== */
function pickChineseVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => /zh[-_]TW/i.test(v.lang)) ||
    voices.find((v) => /zh[-_]HK/i.test(v.lang)) ||
    voices.find((v) => /zh/i.test(v.lang)) ||
    null
  );
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activeSpeakingBtn) {
    activeSpeakingBtn.classList.remove('speaking');
    const span = activeSpeakingBtn.querySelector('span');
    if (span) span.textContent = '朗讀';
    activeSpeakingBtn = null;
  }
}

function speakText(text, btnEl = null) {
  if (!('speechSynthesis' in window)) {
    showToast('此瀏覽器尚未支援語音朗讀功能');
    return;
  }
  if (btnEl && activeSpeakingBtn === btnEl) {
    stopSpeaking();
    return;
  }
  stopSpeaking();

  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickChineseVoice();
  if (voice) utter.voice = voice;
  utter.lang = voice?.lang || 'zh-TW';
  utter.rate = 0.92;
  utter.pitch = 1.0;

  if (btnEl) {
    activeSpeakingBtn = btnEl;
    btnEl.classList.add('speaking');
    const span = btnEl.querySelector('span');
    if (span) span.textContent = '停止';
  }

  utter.onend = () => stopSpeaking();
  utter.onerror = () => stopSpeaking();
  window.speechSynthesis.speak(utter);
}

function setupSpeechRecognition() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    els.micBtn.title = '此瀏覽器不支援語音輸入';
    els.micBtn.style.opacity = '0.45';
    els.micBtn.addEventListener('click', () => {
      showToast('目前瀏覽器不支援語音辨識，建議使用 Chrome 或 Edge');
    });
    return;
  }

  recognition = new SpeechRec();
  recognition.lang = 'zh-TW';
  recognition.interimResults = true;
  recognition.continuous = false;

  recognition.onstart = () => {
    isRecording = true;
    els.micBtn.classList.add('recording');
    els.micBtn.setAttribute('aria-label', '停止語音輸入');
    showToast('請開口言之，正在聆聽……');
  };

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    els.composerInput.value = transcript;
    autoResizeInput();
  };

  recognition.onerror = (event) => {
    isRecording = false;
    els.micBtn.classList.remove('recording');
    if (event.error === 'not-allowed') {
      showToast('未取得麥克風權限，請於瀏覽器允許使用');
    } else if (event.error !== 'aborted') {
      showToast('語音辨識中斷，請再試一次');
    }
  };

  recognition.onend = () => {
    isRecording = false;
    els.micBtn.classList.remove('recording');
    els.micBtn.setAttribute('aria-label', '語音輸入');
  };

  els.micBtn.addEventListener('click', () => {
    if (isRecording) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch {
        showToast('無法啟動麥克風，請稍後再試');
      }
    }
  });
}

/* ==========================================================================
   Message Rendering
   ========================================================================== */
function createMessageElement(msg) {
  const article = document.createElement('article');
  article.className = `message message-${msg.role}`;

  const header = document.createElement('div');
  header.className = 'message-header';

  const roleSpan = document.createElement('span');
  roleSpan.className = 'message-role-label';
  if (msg.role === 'user') {
    roleSpan.textContent = '閣下來函';
  } else {
    const p = PERSONAS[msg.personaId] || PERSONAS[prefs.personaId] || PERSONAS.scholar;
    roleSpan.textContent = `【${p.dynasty}】${p.name}覆箋`;
  }

  const timeSpan = document.createElement('time');
  timeSpan.textContent = formatTime(msg.timestamp);
  header.appendChild(roleSpan);
  header.appendChild(timeSpan);
  article.appendChild(header);

  const card = document.createElement('div');
  card.className = 'message-card';

  const bodyP = document.createElement('p');
  bodyP.className = 'message-text';
  bodyP.textContent = msg.role === 'assistant' ? msg.classical : msg.text;
  card.appendChild(bodyP);

  if (msg.role === 'assistant' && msg.modern) {
    const gloss = document.createElement('div');
    gloss.className = `message-gloss${prefs.showGloss ? '' : ' hidden'}`;

    const label = document.createElement('span');
    label.className = 'gloss-label';
    label.textContent = '今譯';

    const glossText = document.createTextNode(msg.modern);
    gloss.appendChild(label);
    gloss.appendChild(glossText);
    card.appendChild(gloss);
  }

  article.appendChild(card);

  if (msg.role === 'assistant') {
    const actions = document.createElement('div');
    actions.className = 'message-actions';

    const speakBtn = document.createElement('button');
    speakBtn.type = 'button';
    speakBtn.className = 'msg-action-btn';
    speakBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg><span>朗讀</span>';
    speakBtn.addEventListener('click', () => speakText(msg.classical, speakBtn));

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'msg-action-btn';
    copyBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><span>複製雅言</span>';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(msg.classical);
        showToast('已複製文言覆箋');
      } catch {
        showToast('複製失敗，請手動選取文字');
      }
    });

    actions.appendChild(speakBtn);
    actions.appendChild(copyBtn);
    article.appendChild(actions);
  }

  return article;
}

function createThinkingElement() {
  const article = document.createElement('article');
  article.className = 'message message-assistant';
  article.id = 'thinking-indicator';

  const p = PERSONAS[prefs.personaId] || PERSONAS.scholar;
  const header = document.createElement('div');
  header.className = 'message-header';
  const roleSpan = document.createElement('span');
  roleSpan.className = 'message-role-label';
  roleSpan.textContent = `【${p.dynasty}】${p.name}正研墨思索`;
  header.appendChild(roleSpan);

  const card = document.createElement('div');
  card.className = 'message-card';
  const dots = document.createElement('div');
  dots.className = 'thinking-dots';
  dots.innerHTML = '<span></span><span></span><span></span> 執筆擬箋中……';
  card.appendChild(dots);

  article.appendChild(header);
  article.appendChild(card);
  return article;
}

function renderMessages() {
  els.chatContainer.innerHTML = '';
  messages.forEach((msg) => {
    els.chatContainer.appendChild(createMessageElement(msg));
  });
  scrollToBottom();
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    els.chatScroll.scrollTop = els.chatScroll.scrollHeight;
  });
}

function ensureWelcomeMessage() {
  if (messages.length > 0) return;
  const p = PERSONAS[prefs.personaId] || PERSONAS.scholar;
  messages.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    role: 'assistant',
    personaId: p.id,
    classical: p.greeting.classical,
    modern: p.greeting.modern,
    timestamp: Date.now(),
  });
  saveJSON(STORAGE_KEYS.MESSAGES, messages);
}

/* ==========================================================================
   Conversation Actions
   ========================================================================== */
function selectPersona(personaId) {
  if (!PERSONAS[personaId] || personaId === prefs.personaId) {
    toggleSidebar(false);
    return;
  }
  prefs.personaId = personaId;
  saveJSON(STORAGE_KEYS.PREFS, prefs);
  renderPersonas();

  const p = PERSONAS[personaId];
  messages.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    role: 'assistant',
    personaId: p.id,
    classical: p.greeting.classical,
    modern: p.greeting.modern,
    timestamp: Date.now(),
  });
  saveJSON(STORAGE_KEYS.MESSAGES, messages);
  renderMessages();
  toggleSidebar(false);
  showToast(`已切換至【${p.dynasty}】${p.name}`);
}

function resetConversation() {
  stopSpeaking();
  messages = [];
  ensureWelcomeMessage();
  renderMessages();
  showToast('已重展新卷');
}

function exportConversation() {
  if (!messages.length) return;
  const lines = ['# 墨韻雅言・對談卷軸', ''];
  messages.forEach((m) => {
    const t = formatTime(m.timestamp);
    if (m.role === 'user') {
      lines.push(`### 閣下來函 (${t})`, '', m.text, '');
    } else {
      const p = PERSONAS[m.personaId] || PERSONAS.scholar;
      lines.push(`### 【${p.dynasty}】${p.name}覆箋 (${t})`, '', m.classical, '');
      if (m.modern) {
        lines.push(`> **今譯**：${m.modern}`, '');
      }
    }
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `雅言對談錄_${new Date().toISOString().slice(0, 10)}.md`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('已匯出 Markdown 卷軸');
}

async function handleSend() {
  const text = els.composerInput.value.trim();
  if (!text || isSending) return;

  if (isRecording && recognition) {
    recognition.stop();
  }
  stopSpeaking();

  const userMsg = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    role: 'user',
    text,
    timestamp: Date.now(),
  };
  messages.push(userMsg);
  saveJSON(STORAGE_KEYS.MESSAGES, messages);

  els.composerInput.value = '';
  autoResizeInput();

  els.chatContainer.appendChild(createMessageElement(userMsg));
  const thinkingEl = createThinkingElement();
  els.chatContainer.appendChild(thinkingEl);
  scrollToBottom();

  isSending = true;
  els.sendBtn.disabled = true;

  try {
    let reply;
    if (isLiveAIConfigured()) {
      reply = await callAIProvider(apiConfig, messages, prefs.personaId, prefs.showGloss);
    } else {
      // 模擬片刻研墨節奏，讓體驗更從容自然
      await new Promise((r) => setTimeout(r, 340 + Math.random() * 240));
      reply = generateOfflineReply(text, prefs.personaId);
    }

    thinkingEl.remove();

    const assistantMsg = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + 1),
      role: 'assistant',
      personaId: prefs.personaId,
      classical: reply.classical,
      modern: reply.modern || '',
      timestamp: Date.now(),
    };
    messages.push(assistantMsg);
    saveJSON(STORAGE_KEYS.MESSAGES, messages);

    const msgEl = createMessageElement(assistantMsg);
    els.chatContainer.appendChild(msgEl);
    scrollToBottom();

    if (prefs.autoSpeak) {
      const speakBtn = msgEl.querySelector('.msg-action-btn');
      speakText(assistantMsg.classical, speakBtn);
    }
  } catch (err) {
    thinkingEl.remove();
    const errMsg = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + 1),
      role: 'assistant',
      personaId: prefs.personaId,
      classical:
        '嗚呼！方欲傳書靈樞，惜乎驛道受阻，未能通達。煩請閣下查驗左側「靈樞 AI 設定」之金鑰與模型，或暫切回免金鑰雅言模式續談。',
      modern: `連線發生錯誤：${err?.message || '未知錯誤'}。請檢查 API Key、模型名稱或網路連線，也可在設定中清除金鑰切回免金鑰模式。`,
      timestamp: Date.now(),
    };
    messages.push(errMsg);
    saveJSON(STORAGE_KEYS.MESSAGES, messages);
    els.chatContainer.appendChild(createMessageElement(errMsg));
    scrollToBottom();
  } finally {
    isSending = false;
    els.sendBtn.disabled = false;
    els.composerInput.focus();
  }
}

/* ==========================================================================
   Settings Modal (靈樞 AI 設定)
   ========================================================================== */
function renderModelPresets(providerId) {
  const preset = AI_PROVIDERS[providerId] || AI_PROVIDERS.gemini;
  const list = preset.recommendedModels || [];
  els.modelPresets.innerHTML = '';
  const current = els.modelInput.value.trim();

  list.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `model-preset-btn${current === item.id ? ' active' : ''}`;
    btn.textContent = item.label;
    btn.title = item.id;
    btn.addEventListener('click', () => {
      els.modelInput.value = item.id;
      renderModelPresets(providerId);
    });
    els.modelPresets.appendChild(btn);
  });
}

function syncProviderUI(providerId, resetDefaults = false) {
  const preset = AI_PROVIDERS[providerId] || AI_PROVIDERS.gemini;
  els.providerHelp.innerHTML = preset.helpHtml;
  els.apiKeyInput.placeholder = preset.keyPlaceholder;
  els.modelInput.placeholder = preset.defaultModel;
  els.customEndpointField.style.display = providerId === 'custom' ? 'flex' : 'none';

  if (resetDefaults) {
    els.modelInput.value = preset.defaultModel;
    if (providerId === 'custom' && !els.customEndpointInput.value) {
      els.customEndpointInput.value = preset.endpoint;
    }
  }
  renderModelPresets(providerId);
}

function openSettingsModal() {
  els.providerSelect.value = apiConfig.provider || 'gemini';
  els.apiKeyInput.value = apiConfig.apiKey || '';
  els.modelInput.value =
    apiConfig.model || AI_PROVIDERS[apiConfig.provider || 'gemini'].defaultModel;
  els.customEndpointInput.value = apiConfig.customEndpoint || '';
  els.modalStatus.textContent = '';
  els.modalStatus.className = 'modal-status';
  syncProviderUI(els.providerSelect.value, false);

  els.modalBackdrop.classList.add('open');
  els.modalBackdrop.setAttribute('aria-hidden', 'false');
  toggleSidebar(false);
}

function closeSettingsModal() {
  els.modalBackdrop.classList.remove('open');
  els.modalBackdrop.setAttribute('aria-hidden', 'true');
}

function readModalConfig() {
  const provider = els.providerSelect.value;
  const apiKey = els.apiKeyInput.value.trim();
  const model = els.modelInput.value.trim() || AI_PROVIDERS[provider].defaultModel;
  const customEndpoint = els.customEndpointInput.value.trim();
  const enabled = provider === 'custom' ? Boolean(customEndpoint) : Boolean(apiKey);
  return { enabled, provider, apiKey, model, customEndpoint };
}

async function testApiConnection() {
  const draft = readModalConfig();
  if (!draft.enabled) {
    els.modalStatus.textContent = '請先輸入 API Key（或自訂端點網址）再行測試。';
    els.modalStatus.className = 'modal-status error';
    return;
  }
  els.modalStatus.textContent = '正在試探靈樞連線……';
  els.modalStatus.className = 'modal-status';
  els.testApiBtn.disabled = true;

  try {
    const res = await callAIProvider(
      draft,
      [{ role: 'user', text: '閣下安好？請以一句簡短文言回應。' }],
      prefs.personaId,
      false
    );
    els.modalStatus.textContent = `連線成功！覆言：「${res.classical.slice(0, 40)}」`;
    els.modalStatus.className = 'modal-status success';
  } catch (err) {
    els.modalStatus.textContent = err?.message || '連線測試失敗，請確認設定。';
    els.modalStatus.className = 'modal-status error';
  } finally {
    els.testApiBtn.disabled = false;
  }
}

function saveApiSettings() {
  apiConfig = readModalConfig();
  saveJSON(STORAGE_KEYS.API, apiConfig);
  renderEngineStatus();
  closeSettingsModal();
  showToast(
    apiConfig.enabled ? `已啟用 AI 模型：${apiConfig.model}` : '已切回免金鑰雅言模式'
  );
}

function clearApiSettings() {
  apiConfig = structuredClone(defaultApiConfig);
  saveJSON(STORAGE_KEYS.API, apiConfig);
  els.apiKeyInput.value = '';
  els.customEndpointInput.value = '';
  els.modalStatus.textContent = '已清除金鑰並切回免金鑰雅言模式。';
  els.modalStatus.className = 'modal-status success';
  renderEngineStatus();
}

/* ==========================================================================
   Textarea Auto-resize & Event Bindings
   ========================================================================== */
function autoResizeInput() {
  els.composerInput.style.height = 'auto';
  els.composerInput.style.height = `${Math.min(els.composerInput.scrollHeight, 160)}px`;
}

function bindEvents() {
  els.menuBtn.addEventListener('click', () => toggleSidebar(true));
  els.sidebarCloseBtn.addEventListener('click', () => toggleSidebar(false));
  els.sidebarBackdrop.addEventListener('click', () => toggleSidebar(false));

  els.themeBtn.addEventListener('click', () => {
    prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
    saveJSON(STORAGE_KEYS.PREFS, prefs);
    applyTheme();
  });

  els.exportBtn.addEventListener('click', exportConversation);
  els.resetBtn.addEventListener('click', resetConversation);

  els.toggleGloss.checked = prefs.showGloss;
  els.toggleGloss.addEventListener('change', () => {
    prefs.showGloss = els.toggleGloss.checked;
    saveJSON(STORAGE_KEYS.PREFS, prefs);
    document.querySelectorAll('.message-gloss').forEach((el) => {
      el.classList.toggle('hidden', !prefs.showGloss);
    });
  });

  els.toggleAutoSpeak.checked = prefs.autoSpeak;
  els.toggleAutoSpeak.addEventListener('change', () => {
    prefs.autoSpeak = els.toggleAutoSpeak.checked;
    saveJSON(STORAGE_KEYS.PREFS, prefs);
    if (!prefs.autoSpeak) stopSpeaking();
  });

  els.composerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSend();
  });

  els.composerInput.addEventListener('input', autoResizeInput);
  els.composerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      handleSend();
    }
  });

  // Modal bindings
  els.openSettingsBtn.addEventListener('click', openSettingsModal);
  els.modalCloseBtn.addEventListener('click', closeSettingsModal);
  els.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.modalBackdrop) closeSettingsModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.modalBackdrop.classList.contains('open')) {
      closeSettingsModal();
    }
  });

  els.providerSelect.addEventListener('change', () => {
    syncProviderUI(els.providerSelect.value, true);
  });
  els.modelInput.addEventListener('input', () => {
    renderModelPresets(els.providerSelect.value);
  });
  els.testApiBtn.addEventListener('click', testApiConnection);
  els.saveApiBtn.addEventListener('click', saveApiSettings);
  els.clearKeyBtn.addEventListener('click', clearApiSettings);

  // Preload TTS voices
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
}

/* ==========================================================================
   PWA 安裝與 Service Worker
   ========================================================================== */
function setupPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration errors on non-HTTPS local preview
      });
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (els.installAppWrap) {
      els.installAppWrap.hidden = false;
    }
  });

  if (els.installAppBtn) {
    els.installAppBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (outcome === 'accepted' && els.installAppWrap) {
        els.installAppWrap.hidden = true;
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (els.installAppWrap) {
      els.installAppWrap.hidden = true;
    }
    showToast('已將「墨韻雅言」安裝至裝置桌面');
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
function init() {
  // Populate provider dropdown
  Object.values(AI_PROVIDERS).forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    els.providerSelect.appendChild(opt);
  });

  applyTheme();
  renderPersonas();
  renderStarters();
  renderEngineStatus();
  ensureWelcomeMessage();
  renderMessages();
  setupSpeechRecognition();
  bindEvents();
  setupPWA();
}

init();
