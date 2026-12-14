const STORED_PSWRD = "45d1561b5c15d613f470c036860a83e9dbdaf0aff4f3356f37ca7baec820e342";
const STORED_LOGIN = "45d1561b5c15d613f470c036860a83e9dbdaf0aff4f3356f37ca7baec820e342";

// Считает SHA-256 от строки и возвращает hex-строку
async function sha256(text) {
    const bytes = new TextEncoder().encode(text);
    const buffer = await crypto.subtle.digest("SHA-256", bytes);
    const array = new Uint8Array(buffer);
    return Array.from(array)
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
}

// Check login and password
async function checkLogin_and_password(event) {
    event.preventDefault(); // не перезагружать страницу

    const password = document.getElementById("password").value;
    const login = document.getElementById("login").value;
    const hash = await sha256(password);
    const log_hash = await sha256(login);

    if (hash === STORED_PSWRD && log_hash === STORED_LOGIN) {
        window.location.href = "admin_panel.html";
    } else {
        alert("unknown login or password"); 
    }
}

// Вешаем проверку на отправку формы
document.getElementById("loginForm").addEventListener("submit", checkLogin_and_password);