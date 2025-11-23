const content = {
    en: {
        title: "Piano Teacher",
        about: "About Me",
        aboutText: "Welcome to my piano lessons! I am a passionate and experienced piano teacher with over 10 years of experience. I offer lessons for all ages and skill levels. My goal is to make learning piano a fun and rewarding experience.",
        contact: "Contact",
        contactText: "You can reach me at: teacher@piano.com"
    },
    he: {
        title: "מורה לפסנתר",
        about: "אודות",
        aboutText: "ברוכים הבאים לשיעורי הפסנתר שלי! אני מורה לפסנתר נלהבת ומנוסה עם מעל 10 שנות ניסיון. אני מציעה שיעורים לכל הגילאים והרמות. המטרה שלי היא להפוך את לימודי הפסנתר לחוויה מהנה ומתגמלת.",
        contact: "צור קשר",
        contactText: "ניתן ליצור איתי קשר בכתובת: teacher@piano.com"
    },
    ru: {
        title: "Учитель фортепиано",
        about: "Обо мне",
        aboutText: "Добро пожаловать на мои уроки фортепиано! Я увлеченный и опытный преподаватель фортепиано с более чем 10-летним опытом. Я предлагаю уроки для всех возрастов и уровней подготовки. Моя цель - сделать обучение игре на фортепиано увлекательным и полезным занятием.",
        contact: "Контакт",
        contactText: "Вы можете связаться со мной по адресу: teacher@piano.com"
    }
};

let currentLang = 'en';

function changeLanguage(lang) {
    currentLang = lang;
    render();
}

function setDirection() {
    if (currentLang === 'he') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }
}

function render() {
    setDirection();
    const app = document.getElementById('app');
    const navbarBrand = document.querySelector('.navbar-brand');
    navbarBrand.textContent = content[currentLang].title;
    app.innerHTML = `
        <div class="container">
            <div class="row mt-4">
                <div class="col-md-8 offset-md-2">
                    <div class="card">
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-4">
                                    <img src="assets/images/profile.svg" class="img-fluid rounded-circle p-2" alt="Profile Picture">
                                </div>
                                <div class="col-md-8">
                                    <h2 class="card-title">${content[currentLang].about}</h2>
                                    <p class="card-text">${content[currentLang].aboutText}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card mt-4">
                        <div class="card-body">
                            <h2 class="card-title">${content[currentLang].contact}</h2>
                            <p class="card-text">${content[currentLang].contactText}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', render);
