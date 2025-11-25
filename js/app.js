const content = {
    en: {
        title: "Melody Piano Studio",
        langLabel: "Language",
        languages: { en: "English", he: "Hebrew", ru: "Russian" },
        nav: { about: "About", services: "Services", testimonials: "Stories", contact: "Contact" },
        hero: {
            headline: "Find Your Rhythm, Find Yourself",
            subheadline: "A mindful approach to piano mastery, blending technical precision with creative expression.",
            cta: "Begin Your Journey"
        },
        services: [
            { title: "Private Lessons", description: "One-on-one instruction tailored to your unique goals, whether you're a beginner or an advanced player.", icon: "fa-music" },
            { title: "Music Theory", description: "Deepen your understanding of the language of music through comprehensive theory and composition workshops.", icon: "fa-book-open" },
            { title: "Performance Coaching", description: "Build confidence and stage presence with specialized coaching for recitals, exams, and auditions.", icon: "fa-microphone-lines" }
        ],
        testimonials: [
            { name: "Sarah J.", text: "Learning with Melody Studio has been a transformative experience. I've not only improved my playing but found a new source of joy.", role: "Adult Student" },
            { name: "David M.", text: "The patience and expertise shown here are unmatched. My son looks forward to his lesson every single week.", role: "Parent" },
            { name: "Elena R.", text: "A truly holistic approach to music education. I feel seen and heard as an artist.", role: "Advanced Student" }
        ],
        about: {
            title: "About Me",
            subtitle: "Pianist. Educator. Mentor.",
            text: "With over a decade of experience, I believe that learning piano is more than just hitting the right notes—it's about discovering your inner voice. My teaching philosophy is rooted in patience, mindfulness, and the joy of musical discovery. I hold a Master's degree in Piano Performance and have guided hundreds of students on their musical paths."
        },
        contact: {
            title: "Get in Touch",
            text: "Ready to start your musical journey? Fill out the form below or connect with me on social media.",
            form: {
                name: "Name",
                email: "Email",
                message: "Message",
                submit: "Send Message"
            }
        },
        socials: [
            { platform: "Instagram", url: "#", icon: "fa-instagram" },
            { platform: "Facebook", url: "#", icon: "fa-facebook-f" },
            { platform: "YouTube", url: "#", icon: "fa-youtube" }
        ]
    },
    he: {
        title: "סטודיו למלודיה",
        langLabel: "שפה",
        languages: { en: "אנגלית", he: "עברית", ru: "רוסית" },
        nav: { about: "אודות", services: "שירותים", testimonials: "המלצות", contact: "צור קשר" },
        hero: {
            headline: "מצאו את הקצב שלכם",
            subheadline: "גישה קשובה ללימוד פסנתר, המשלבת דיוק טכני עם ביטוי יצירתי.",
            cta: "התחילו את המסע"
        },
        services: [
            { title: "שיעורים פרטיים", description: "הוראה אישית המותאמת למטרות הייחודיות שלכם, בין אם אתם מתחילים או מתקדמים.", icon: "fa-music" },
            { title: "תיאוריה מוזיקלית", description: "העמיקו את ההבנה שלכם בשפת המוזיקה באמצעות סדנאות תיאוריה והלחנה מקיפות.", icon: "fa-book-open" },
            { title: "אימון להופעה", description: "בנו ביטחון ונוכחות בימתית עם אימון מיוחד לרסיטלים, מבחנים ואודישנים.", icon: "fa-microphone-lines" }
        ],
        testimonials: [
            { name: "שרה ג.", text: "הלמידה בסטודיו מלודיה הייתה חוויה משנה חיים. לא רק שיפרתי את הנגינה אלא מצאתי מקור חדש לשמחה.", role: "תלמידה בוגרת" },
            { name: "דוד מ.", text: "הסבלנות והמקצועיות כאן הן ללא תחרות. הבן שלי מחכה לשיעור שלו כל שבוע.", role: "הורה" },
            { name: "ילנה ר.", text: "גישה הוליסטית אמיתית לחינוך מוזיקלי. אני מרגישה שרואים ושומעים אותי כאמנית.", role: "תלמידה מתקדמת" }
        ],
        about: {
            title: "אודותיי",
            subtitle: "פסנתרנית. מחנכת. מנטורית.",
            text: "עם מעל עשור של ניסיון, אני מאמינה שלימוד פסנתר הוא יותר מסתם ללחוץ על הקלידים הנכונים - זה גילוי הקול הפנימי שלכם. פילוסופיית ההוראה שלי מושרשת בסבלנות, קשיבות ושמחת הגילוי המוזיקלי. אני בעלת תואר שני בביצוע פסנתר והדרכתי מאות תלמידים בדרכם המוזיקלית."
        },
        contact: {
            title: "צרו קשר",
            text: "מוכנים להתחיל במסע המוזיקלי? מלאו את הטופס למטה או התחברו איתי ברשתות החברתיות.",
            form: {
                name: "שם",
                email: "אימייל",
                message: "הודעה",
                submit: "שלח הודעה"
            }
        },
        socials: [
            { platform: "אינסטגרם", url: "#", icon: "fa-instagram" },
            { platform: "פייסבוק", url: "#", icon: "fa-facebook-f" },
            { platform: "יוטיוב", url: "#", icon: "fa-youtube" }
        ]
    },
    ru: {
        title: "Студия Мелодия",
        langLabel: "Язык",
        languages: { en: "Английский", he: "Иврит", ru: "Русский" },
        nav: { about: "Обо мне", services: "Услуги", testimonials: "Отзывы", contact: "Контакт" },
        hero: {
            headline: "Найдите свой ритм",
            subheadline: "Осознанный подход к игре на фортепиано, сочетающий техническую точность с творческим самовыражением.",
            cta: "Начать путешествие"
        },
        services: [
            { title: "Частные уроки", description: "Индивидуальное обучение, адаптированное к вашим уникальным целям, будь вы новичок или продвинутый музыкант.", icon: "fa-music" },
            { title: "Теория музыки", description: "Углубите свое понимание языка музыки с помощью комплексных семинаров по теории и композиции.", icon: "fa-book-open" },
            { title: "Подготовка к сцене", description: "Развивайте уверенность и сценическое мастерство с помощью специальной подготовки к концертам и экзаменам.", icon: "fa-microphone-lines" }
        ],
        testimonials: [
            { name: "Сара Дж.", text: "Обучение в студии Мелодия изменило мою жизнь. Я не только улучшила технику, но и нашла новый источник радости.", role: "Взрослый ученик" },
            { name: "Давид М.", text: "Терпение и профессионализм здесь не имеют себе равных. Мой сын ждет урока каждую неделю.", role: "Родитель" },
            { name: "Елена Р.", text: "По-настоящему целостный подход к музыкальному образованию. Я чувствую себя настоящим артистом.", role: "Продвинутый ученик" }
        ],
        about: {
            title: "Обо мне",
            subtitle: "Пианист. Педагог. Наставник.",
            text: "Имея более чем десятилетний опыт, я верю, что обучение игре на фортепиано — это больше, чем просто нажатие правильных клавиш. Это поиск своего внутреннего голоса. Моя философия преподавания основана на терпении, внимательности и радости музыкальных открытий. У меня степень магистра и сотни успешных учеников."
        },
        contact: {
            title: "Связаться",
            text: "Готовы начать свой музыкальный путь? Заполните форму ниже или свяжитесь со мной в социальных сетях.",
            form: {
                name: "Имя",
                email: "Email",
                message: "Сообщение",
                submit: "Отправить"
            }
        },
        socials: [
            { platform: "Instagram", url: "#", icon: "fa-instagram" },
            { platform: "Facebook", url: "#", icon: "fa-facebook-f" },
            { platform: "YouTube", url: "#", icon: "fa-youtube" }
        ]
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
    const t = content[currentLang];
    
    const navbarBrand = document.querySelector('.navbar-brand');
    navbarBrand.textContent = t.title;

    // Navbar Items
    const navItemsContainer = document.getElementById('nav-items');
    if (navItemsContainer) {
        navItemsContainer.innerHTML = `
            <li class="nav-item"><a class="nav-link" href="#services">${t.nav.services}</a></li>
            <li class="nav-item"><a class="nav-link" href="#about">${t.nav.about}</a></li>
            <li class="nav-item"><a class="nav-link" href="#testimonials">${t.nav.testimonials}</a></li>
            <li class="nav-item"><a class="nav-link" href="#contact">${t.nav.contact}</a></li>
            <li class="nav-item dropdown ms-lg-3">
                <a class="nav-link dropdown-toggle btn btn-outline-light rounded-pill px-3" href="#" id="languageDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="fa-solid fa-globe me-1"></i> ${t.languages[currentLang]}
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
        <header class="hero-section d-flex align-items-center justify-content-center text-center text-white">
            <div class="container position-relative z-2">
                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <h1 class="display-2 fw-bold mb-4 animate-fade-up">${t.hero.headline}</h1>
                        <p class="lead mb-5 animate-fade-up delay-1 opacity-90">${t.hero.subheadline}</p>
                        <a href="#contact" class="btn btn-primary btn-lg px-5 py-3 rounded-pill animate-fade-up delay-2 shadow-lg text-uppercase tracking-wide">${t.hero.cta}</a>
                    </div>
                </div>
            </div>
            <div class="hero-overlay"></div>
        </header>

        <!-- Services Section -->
        <section id="services" class="py-6 bg-light">
            <div class="container">
                <div class="text-center mb-5">
                    <h2 class="section-title">${t.nav.services}</h2>
                    <div class="separator mx-auto"></div>
                </div>
                <div class="row g-4">
                    ${t.services.map(service => `
                        <div class="col-md-4">
                            <div class="card service-card h-100 border-0 shadow-sm text-center p-4">
                                <div class="card-body">
                                    <div class="icon-circle mb-4 mx-auto">
                                        <i class="fa-solid ${service.icon} fa-2x text-white"></i>
                                    </div>
                                    <h3 class="h4 card-title mb-3">${service.title}</h3>
                                    <p class="card-text text-muted">${service.description}</p>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="py-6">
            <div class="container">
                <div class="row align-items-center gy-5">
                    <div class="col-lg-6">
                        <div class="about-image-wrapper position-relative">
                            <img src="assets/images/profile.svg" class="img-fluid rounded-3 shadow-lg about-img" alt="Teacher Profile">
                            <div class="experience-badge shadow">
                                <span class="h2 d-block fw-bold mb-0">10+</span>
                                <span class="small text-uppercase">Years Exp.</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6 ps-lg-5">
                        <h2 class="display-5 fw-bold mb-2">${t.about.title}</h2>
                        <p class="text-primary fw-bold mb-4 text-uppercase tracking-wide">${t.about.subtitle}</p>
                        <p class="lead text-secondary mb-4 lh-lg">${t.about.text}</p>
                        <img src="assets/images/signature_placeholder.svg" alt="Signature" class="opacity-50" style="height: 50px;">
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="py-6 bg-primary text-white position-relative overflow-hidden">
            <div class="container position-relative z-2">
                <div class="text-center mb-5">
                    <h2 class="section-title text-white">${t.nav.testimonials}</h2>
                    <div class="separator bg-white mx-auto"></div>
                </div>
                <div class="row justify-content-center">
                    <div class="col-lg-10">
                        <div id="testimonialCarousel" class="carousel slide" data-bs-ride="carousel">
                            <div class="carousel-inner">
                                ${t.testimonials.map((item, index) => `
                                    <div class="carousel-item ${index === 0 ? 'active' : ''}">
                                        <div class="text-center px-5">
                                            <i class="fa-solid fa-quote-left fa-3x opacity-25 mb-4"></i>
                                            <figure>
                                                <blockquote class="blockquote mb-4">
                                                    <p class="fs-4 fst-italic lh-base">"${item.text}"</p>
                                                </blockquote>
                                                <figcaption class="blockquote-footer text-white-50 fs-6">
                                                    <cite title="Source Title" class="text-white fw-bold">${item.name}</cite> - ${item.role}
                                                </figcaption>
                                            </figure>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
                                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span class="visually-hidden">Previous</span>
                            </button>
                            <button class="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
                                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                <span class="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Decorative Background Elements -->
             <i class="fa-solid fa-music position-absolute start-0 bottom-0 text-white opacity-10 fa-10x" style="transform: translate(-30%, 30%) rotate(15deg);"></i>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="py-6 bg-light">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-8 text-center mb-5">
                        <h2 class="section-title">${t.contact.title}</h2>
                        <p class="text-muted lead">${t.contact.text}</p>
                    </div>
                </div>
                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <div class="card border-0 shadow-lg overflow-hidden">
                            <div class="card-body p-5">
                                <form>
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <div class="form-floating">
                                                <input type="text" class="form-control" id="name" placeholder="${t.contact.form.name}">
                                                <label for="name">${t.contact.form.name}</label>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="form-floating">
                                                <input type="email" class="form-control" id="email" placeholder="${t.contact.form.email}">
                                                <label for="email">${t.contact.form.email}</label>
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating">
                                                <textarea class="form-control" placeholder="${t.contact.form.message}" id="message" style="height: 150px"></textarea>
                                                <label for="message">${t.contact.form.message}</label>
                                            </div>
                                        </div>
                                        <div class="col-12 text-center mt-4">
                                            <button type="button" class="btn btn-primary btn-lg px-5 rounded-pill w-100 w-md-auto">${t.contact.form.submit}</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div class="card-footer bg-white p-4 text-center border-top-0">
                                <div class="d-flex justify-content-center gap-3">
                                    ${t.socials.map(social => `
                                        <a href="${social.url}" class="social-btn rounded-circle d-flex align-items-center justify-content-center text-decoration-none transition-all">
                                            <i class="fa-brands ${social.icon}"></i>
                                        </a>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <footer class="py-4 text-center text-muted small bg-dark border-top border-secondary">
            <div class="container">
                &copy; ${new Date().getFullYear()} ${t.title}. All rights reserved.
            </div>
        </footer>
    `;
}

// Expose function to window for inline click handlers
window.changeLanguage = changeLanguage;

document.addEventListener('DOMContentLoaded', render);
