window.onload = function() {
alert("أهلاً بيكي في صفحتي، نورتيني");
};

document.getElementById("closeWelcome").addEventListener("click", function() {
document.getElementById("welcomeBox").style.display = "none";
});

const button = document.getElementById("helloBtn");
const message = document.getElementById("message");

button.addEventListener("click", function() {
message.textContent = "Hello, Maryam!";
});

let isLight = true;
document.getElementById("colorBtn").addEventListener("click", function() {
if (isLight) {
document.body.style.backgroundColor = "#fff3e0";
isLight = false;
} else {
document.body.style.backgroundColor = "#f8f9fa";
isLight = true;
}
});

document.getElementById("toggleBtn").addEventListener("click", function() {
let section = document.getElementById("lastSection");
if (section.style.display === "none") {
section.style.display = "block";
} else {
section.style.display = "none";
}
});