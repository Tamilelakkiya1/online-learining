// Elements
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const loginBtn = document.getElementById("submitLogin");
const registerBtn = document.getElementById("submitRegister");
const logoutBtn = document.getElementById("logoutBtn");
const userGreeting = document.getElementById("userGreeting");

// Close modals when clicking outside
window.onclick = function (event) {
  if (event.target === loginModal) loginModal.style.display = "none";
  if (event.target === registerModal) registerModal.style.display = "none";
};

// REGISTER FUNCTION
registerBtn.onclick = () => {
  const username = document.getElementById("regUsername").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  const userData = { username, email, password };
  localStorage.setItem("user", JSON.stringify(userData));
  alert("Registered successfully! You can now login.");
  registerModal.style.display = "none";
};

// LOGIN FUNCTION
loginBtn.onclick = () => {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (storedUser && storedUser.username === username && storedUser.password === password) {
    localStorage.setItem("isLoggedIn", "true");
    updateUI();
    loginModal.style.display = "none";
    alert("Login successful!");
  } else {
    alert("Invalid credentials!");
  }
};

// LOGOUT FUNCTION
logoutBtn.onclick = () => {
  localStorage.setItem("isLoggedIn", "false");
  updateUI();
};

// UI Update Function
function updateUI() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const user = JSON.parse(localStorage.getItem("user"));
  const loginButton = document.getElementById("loginBtn");
  const registerButton = document.getElementById("registerBtn");

  if (isLoggedIn && user) {
    userGreeting.innerText = `Welcome, ${user.username}!`;
    loginButton.style.display = "none";
    registerButton.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    userGreeting.innerText = "";
    loginButton.style.display = "inline-block";
    registerButton.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}

// Initialize
window.onload = updateUI;
