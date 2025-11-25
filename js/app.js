const content = {
    en: {
        title: "Melody Piano Studio",
        langLabel: "Language",
        languages: { en: "English", he: "Hebrew", ru: "Russian" },
        nav: { about: "About", philosophy: "Philosophy", contact: "Contact" },
        hero: {
            headline: "Master the Art of Piano",
            subheadline: "Unlock your musical potential with personalized lessons for all ages and skill levels.",
            cta: "Book Your First Lesson"
        },
        features: [
            { title: "Personalized Approach", icon: "fa-user-music", text: "Customized lesson plans tailored to your individual goals and learning style." },
            { title: "Classical & Modern", icon: "fa-music", text: "Explore a diverse repertoire from Bach and Beethoven to contemporary pop and jazz." },
            { title: "Performance Opportunities", icon: "fa-star", text: "Regular recitals and masterclasses to build confidence and stage presence." }
        ],
        about: {
            title: "Meet Your Teacher",
            text: "Welcome! I am a passionate educator with over 10 years of experience guiding students on their musical journeys. Whether you are a complete beginner or an advanced player looking to refine your technique, I am here to help you find your unique voice at the keys."
        },
        contact: {
            title: "Start Your Journey",
            text: "Ready to play? Contact me today to schedule a consultation.",
            email: "teacher@piano.com",
            button: "Send Message"
        }
    },
    he: {
        title: "סטודיו למלודיה",
        langLabel: "שפה",
        languages: { en: "אנגלית", he: "עברית", ru: "רוסית" },
        nav: { about: "אודות", philosophy: "פילוסופיה", contact: "צור קשר" },
        hero: {
            headline: "האמנות שבנגינה",
            subheadline: "גלו את הפוטנציאל המוזיקלי שלכם עם שיעורים מותאמים אישית לכל הגילאים והרמות.",
            cta: "הזמינו שיעור ניסיון"
        },
        features: [
            { title: "גישה אישית", icon: "fa-user-music", text: "תכנית לימודים מותאמת אישית למטרות ולסגנון הלימוד הייחודי שלכם." },
            { title: "קלאסי ומודרני", icon: "fa-music", text: "רפרטואר עשיר מבאך ובטהובן ועד פופ וג'אז עכשווי." },
            { title: "הזדמנויות הופעה", icon: "fa-star", text: "רסיטלים וכיתות אמן לבניית ביטחון עצמי וניסיון בימתי." }
        ],
        about: {
            title: "הכירו את המורה",
            text: "ברוכים הבאים! אני מחנכת נלהבת עם מעל 10 שנות ניסיון בהובלת תלמידים במסעם המוזיקלי. בין אם אתם מתחילים או נגנים מתקדמים, אני כאן לעזור לכם למצוא את הקול הייחודי שלכם."
        },
        contact: {
            title: "התחילו את המסע",
            text: "מוכנים לנגן? צרו קשר עוד היום לתיאום פגישת ייעוץ.",
            email: "teacher@piano.com",
            button: "שלח הודעה"
        }
    },
    ru: {
        title: "Студия Мелодия",
        langLabel: "Язык",
        languages: { en: "Английский", he: "Иврит", ru: "Русский" },
        nav: { about: "Обо мне", philosophy: "Философия", contact: "Контакт" },
        hero: {
            headline: "Мастерство игры на фортепиано",
            subheadline: "Раскройте свой музыкальный потенциал с помощью индивидуальных уроков для всех возрастов.",
            cta: "Записаться на урок"
        },
        features: [
            { title: "Индивидуальный подход", icon: "fa-user-music", text: "Планы уроков, адаптированные к вашим целям и стилю обучения." },
            { title: "Классика и современность", icon: "fa-music", text: "Разнообразный репертуар от Баха и Бетховена до поп-музыки и джаза." },
            { title: "Выступления", icon: "fa-star", text: "Регулярные концерты и мастер-классы для развития уверенности на сцене." }
        ],
        about: {
            title: "О преподавателе",
            text: "Добро пожаловать! Я страстный педагог с более чем 10-летним опытом. Независимо от того, новичок вы или продвинутый пианист, я помогу вам найти свой уникальный стиль."
        },
        contact: {
            title: "Начните свой путь",
            text: "Готовы играть? Свяжитесь со мной сегодня, чтобы назначить консультацию.",
            email: "teacher@piano.com",
            button: "Отправить сообщение"
        }
    }
};

let currentLang = localStorage.getItem('piano_teacher_lang') || 'en';

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('piano_teacher_lang', lang);
    render();
}

function setDirection() {
    const dir = currentLang === 'he' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', currentLang);
}

function render() {
    setDirection();
    const t = content[currentLang]; // shorthand for translation
    
    const navbarBrand = document.querySelector('.navbar-brand');
    navbarBrand.textContent = t.title;

    // Render Navbar Items (including Dropdown)
    const navItemsContainer = document.getElementById('nav-items');
    if (navItemsContainer) {
        const currentLangName = t.languages[currentLang];
        navItemsContainer.innerHTML = `
            <li class="nav-item"><a class="nav-link" href="#">${t.nav.about}</a></li>
            <li class="nav-item"><a class="nav-link" href="#">${t.nav.philosophy}</a></li>
            <li class="nav-item"><a class="nav-link" href="#">${t.nav.contact}</a></li>
            <li class="nav-item dropdown ms-lg-3">
                <a class="nav-link dropdown-toggle btn btn-outline-light rounded-pill px-3" href="#" id="languageDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="fa-solid fa-globe me-1"></i> ${currentLangName}
                </a>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="languageDropdown">
                    <li><button class="dropdown-item ${currentLang === 'en' ? 'active' : ''}" onclick="changeLanguage('en')">English</button></li>
                    <li><button class="dropdown-item ${currentLang === 'he' ? 'active' : ''}" onclick="changeLanguage('he')">עברית</button></li>
                    <li><button class="dropdown-item ${currentLang === 'ru' ? 'active' : ''}" onclick="changeLanguage('ru')">Русский</button></li>
                </ul>
            </li>
        `;
    }

    const app = document.getElementById('app');
    app.innerHTML = `
        <!-- Hero Section -->
        <header class="hero-section text-center text-white d-flex align-items-center justify-content-center">
            <div class="container position-relative z-2">
                <h1 class="display-3 fw-bold mb-3 animate-fade-up">${t.hero.headline}</h1>
                <p class="lead mb-4 animate-fade-up delay-1">${t.hero.subheadline}</p>
                <button class="btn btn-primary btn-lg px-5 py-3 rounded-pill animate-fade-up delay-2 shadow-lg">${t.hero.cta}</button>
            </div>
            <div class="hero-overlay"></div>
        </header>

        <!-- Features Section -->
        <section class="py-5 bg-light">
            <div class="container">
                <div class="row g-4">
                    ${t.features.map((feature, index) => `
                        <div class="col-md-4">
                            <div class="feature-card text-center p-4 h-100 bg-white rounded-4 shadow-sm hover-lift">
                                <div class="icon-wrapper mb-3 text-primary">
                                    <i class="fa-solid ${feature.icon} fa-2x"></i>
                                </div>
                                <h3 class="h5 fw-bold mb-3">${feature.title}</h3>
                                <p class="text-muted">${feature.text}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section class="py-5">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-5 mb-4 mb-lg-0 text-center">
                        <div class="profile-image-container position-relative d-inline-block">
                             <img src="assets/images/profile.svg" class="img-fluid rounded-circle shadow-lg profile-img" alt="Teacher Profile">
                             <div class="decorative-circle"></div>
                        </div>
                    </div>
                    <div class="col-lg-7">
                        <h2 class="display-5 fw-bold mb-4 text-dark">${t.about.title}</h2>
                        <p class="lead text-secondary lh-lg">${t.about.text}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="py-5 bg-dark text-white contact-section">
            <div class="container text-center">
                <h2 class="display-5 fw-bold mb-3">${t.contact.title}</h2>
                <p class="lead mb-5 opacity-75">${t.contact.text}</p>
                <a href="mailto:${t.contact.email}" class="btn btn-outline-light btn-lg px-5 py-3 rounded-pill hover-fill">
                    ${t.contact.button}
                </a>
            </div>
        </section>

        <footer class="py-4 text-center text-muted small">
            &copy; ${new Date().getFullYear()} ${t.title}. All rights reserved.
        </footer>
    `;
}

// Expose function to window for inline click handlers
window.changeLanguage = changeLanguage;

document.addEventListener('DOMContentLoaded', render);
