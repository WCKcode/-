let display = document.getElementById("display");
let log = document.getElementById("log");
let history = [];
let clickSound = document.getElementById("clickSound");

function appendValue(val) {
    display.value += val;
    clickSound.play();
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        display.value = result;
        history.push({expression, result});
        updateLog();
    } catch {
        display.value = "خطأ";
    }
    clickSound.play();
}

function resetAll() {
    display.value = "";
    clickSound.play();
}

function resetLog() {
    history = [];
    updateLog();
    clickSound.play();
}

function updateLog() {
    log.innerHTML = "";
    history.forEach(item => {
        log.innerHTML += `<p>${item.expression} = ${item.result}</p>`;
    });
}

document.getElementById("settingsBtn").addEventListener("click", function() {
    let menu = document.getElementById("settingsMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
});

function changeLanguage(lang) {
    if (lang === "en") {
        document.documentElement.lang = "en";
        alert("Language changed to English");
    } else {
        document.documentElement.lang = "ar";
        alert("تم تغيير اللغة إلى العربية");
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-theme");
}
