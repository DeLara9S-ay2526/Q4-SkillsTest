const user = "Username";
const password = "1234567890password";

function logAccount() {
    let userName = document.getElementById("user").value;
    let passWord = document.getElementById("pass").value;
    let log = document.getElementById("log");
    if (user === userName && password === passWord) {
        log.innerText = "Access Granted";
        window.location.href = "notebook.html";
    } else {
        log.innerText = "Access Denied";
    }
}