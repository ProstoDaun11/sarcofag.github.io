const STORED_PSWRD = "561bcbae772fb024db3c94ecf0508a56d493c7cb71efbd207c3e821f182a63ee";
const STORED_LOGIN = "561bcbae772fb024db3c94ecf0508a56d493c7cb71efbd207c3e821f182a63ee";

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
