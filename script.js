const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("full-name").value.trim();
        alert(`Thanks, ${name}. Your message was sent.`);
        form.reset();
    });
}

// AI Assistant Widget Logic
const aiToggle = document.getElementById("ai-toggle");
const aiPanel = document.getElementById("ai-panel");
const aiClose = document.getElementById("ai-close");
const aiForm = document.getElementById("ai-form");
const aiInput = document.getElementById("ai-input");
const aiMessages = document.getElementById("ai-messages");

function addAiMessage(text, sender) {
    if (!aiMessages) return;
    const div = document.createElement("div");
    div.className = `ai-msg ${sender}`;
    div.textContent = text;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

function getLocalAiReply(q) {
    const text = q.toLowerCase();
    if (text.includes("مهارات") || text.includes("skill") || text.includes("تقنيات")) {
        return "تتقن مرح أساسيات تطوير الواجهات الأمامية: HTML لهيكلة الصفحات، CSS مع Flexbox وGrid والتصميم المتجاوب، وJavaScript للتفاعل والنماذج.";
    }
    if (text.includes("مشاريع") || text.includes("مشروع") || text.includes("project")) {
        return "لدى مرح 6 مشاريع تطبيقية: Dental Clinic Site، Study Task List، Corner Bakery Menu، Unit Converter، Tech Notes Reader، وHTML & CSS Quiz.";
    }
    if (text.includes("تواصل") || text.includes("contact") || text.includes("إيميل")) {
        return "يمكنك التواصل مع مرح مباشرة عبر صفحة Contact وملء نموذج الاسم والبريد والرسالة.";
    }
    if (text.includes("من") || text.includes("مرح") || text.includes("about")) {
        return "مرح أبو حمرة طالبة هندسة أنظمة حاسوب تهتم ببناء مواقع ويب منظمة ومتجاوبة باستخدام HTML وCSS وJavaScript.";
    }
    return "أهلاً بك! يمكنك سؤالي عن مهارات مرح، أو مشاريعها الستة، أو طريقة التواصل معها.";
}

if (aiToggle && aiPanel) {
    aiToggle.addEventListener("click", () => {
        const willOpen = aiPanel.hasAttribute("hidden");
        aiPanel.toggleAttribute("hidden", !willOpen);
        aiToggle.setAttribute("aria-expanded", String(willOpen));
        if (willOpen && aiMessages && aiMessages.children.length === 0) {
            addAiMessage("مرحباً! أنا المساعد الذكي لبورتفوليو مرح. اسألني عن مشاريعها أو مهاراتها.", "bot");
        }
    });
}

if (aiClose && aiPanel && aiToggle) {
    aiClose.addEventListener("click", () => {
        aiPanel.setAttribute("hidden", "");
        aiToggle.setAttribute("aria-expanded", "false");
    });
}

if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const question = aiInput.value.trim();
        if (!question) return;

        addAiMessage(question, "user");
        aiInput.value = "";

        setTimeout(() => {
            addAiMessage(getLocalAiReply(question), "bot");
        }, 350);
    });
}
