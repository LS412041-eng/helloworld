const translations = {
    en: { greeting: "Hello World", desc: "Welcome to this cozy little corner." },
    zh: { greeting: "你好，世界", desc: "歡迎來到這個溫暖的小角落。" },
    ja: { greeting: "こんにちは世界", desc: "この温かい場所へようこそ。" },
    fr: { greeting: "Bonjour le Monde", desc: "Bienvenue dans ce petit coin douillet." },
    es: { greeting: "Hola Mundo", desc: "Bienvenido a este pequeño rincón acogedor." }
};

const greetingEl = document.getElementById('greeting');
const descEl = document.getElementById('description');
const selector = document.getElementById('langSelector');

// 更新畫面函式 (帶有淡入淡出效果)
function updateLanguage(lang) {
    greetingEl.style.opacity = 0;
    descEl.style.opacity = 0;

    setTimeout(() => {
        greetingEl.textContent = translations[lang].greeting;
        descEl.textContent = translations[lang].desc;
        greetingEl.style.opacity = 1;
        descEl.style.opacity = 1;
    }, 300);
}

// 事件監聽：手動切換
selector.addEventListener('change', (e) => {
    updateLanguage(e.target.value);
});

// 功能強大體現：自動偵測瀏覽器語系
window.onload = () => {
    const userLang = navigator.language.substring(0, 2);
    if (translations[userLang]) {
        selector.value = userLang;
        updateLanguage(userLang);
    }
};