const jsdom = require("jsdom");
const { JSDOM } = jsdom;
const fs = require('fs');
const path = require('path');

// Load the HTML and JS files
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
const js = fs.readFileSync(path.resolve(__dirname, '../js/app.js'), 'utf8');

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  resources: "usable",
  url: "http://localhost/" // Needed for localStorage
});

const { window } = dom;
const { document } = window;

// Mock localStorage
const localStorageMock = (function() {
  let store = {};
  return {
    getItem: function(key) {
      return store[key] || null;
    },
    setItem: function(key, value) {
      store[key] = value.toString();
    },
    clear: function() {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Evaluate our app code in the JSDOM environment
// Using eval to ensure synchronous execution
try {
    window.eval(js);
} catch (e) {
    console.error("Error evaluating app.js:", e);
}

function runTests() {
    console.log("Running Tests...");
    let passed = 0;
    let failed = 0;

    function assert(condition, message) {
        if (condition) {
            console.log(`✅ PASS: ${message}`);
            passed++;
        } else {
            console.error(`❌ FAIL: ${message}`);
            failed++;
        }
    }

    // Test 1: Default Language (English)
    // Trigger render manually to be sure
    window.changeLanguage('en'); 
    let brandText = document.querySelector('.navbar-brand').textContent;
    assert(brandText === "Melody Piano Studio", "Default language (EN) title is correct");

    // Test 2: Change to Hebrew
    window.changeLanguage('he');
    brandText = document.querySelector('.navbar-brand').textContent;
    let dir = document.documentElement.getAttribute('dir');
    let langStore = window.localStorage.getItem('piano_teacher_lang');
    
    assert(brandText === "סטודיו למלודיה", "Hebrew title is correct");
    assert(dir === "rtl", "Direction is RTL for Hebrew");
    assert(langStore === "he", "LocalStorage updated to 'he'");

    // Test 3: Change to Russian
    window.changeLanguage('ru');
    brandText = document.querySelector('.navbar-brand').textContent;
    dir = document.documentElement.getAttribute('dir');
    
    assert(brandText === "Студия Мелодия", "Russian title is correct");
    assert(dir === "ltr", "Direction is LTR for Russian");

    // Test 4: Dropdown Content
    // Check if dropdown button text updates (it should show 'Русский' now)
    let dropdownBtn = document.getElementById('languageDropdown');
    // The innerHTML might contain the icon <i> tag, so check text content
    assert(dropdownBtn.textContent.includes("Русский"), "Dropdown button shows current language");

    console.log(`\nTest Summary: ${passed} Passed, ${failed} Failed`);
    if (failed > 0) process.exit(1);
}

// Give a slight delay for script execution then run
setTimeout(runTests, 100);
