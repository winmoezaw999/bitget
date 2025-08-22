const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

document.getElementById("showRegister").addEventListener("click", function (e) {
  e.preventDefault();
  loginForm.classList.remove("active");
  registerForm.classList.add("active");
});

document.getElementById("showLogin").addEventListener("click", function (e) {
  e.preventDefault();
  registerForm.classList.remove("active");
  loginForm.classList.add("active");
});
