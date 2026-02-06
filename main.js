document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     DARK MODE
  ========================= */
  const darkToggle = document.getElementById("darkToggle");
  if (darkToggle) {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
      darkToggle.textContent = "☀️";
    }
    darkToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      darkToggle.textContent = isDark ? "☀️" : "🌙";
    });
  }

  /* =========================
     RESPONSIVE MENU
  ========================= */
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  /* =========================
     STICKY NAVBAR
  ========================= */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    });
  }

  /* =========================
     SIGNUP FORM
  ========================= */
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value;
      if (!name || !email || !password) return alert("يرجى تعبئة جميع الحقول");

      const users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.some(u => u.email === email)) return alert("البريد الإلكتروني مستخدم مسبقاً");

      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      signupForm.reset();
      alert("تم إنشاء الحساب بنجاح ✅");
      window.location.href = "login.html";
    });
  }

  /* =========================
     LOGIN FORM
  ========================= */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) return alert("البريد أو كلمة المرور غير صحيحة");

      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");
      loginForm.reset();
      window.location.href = "index.html";
    });
  }

  /* =========================
     AUTH GUARD
  ========================= */
  const protectedPages = ["dashboard.html","profile.html","materials.html","quizzes.html"];
  const currentPage = location.pathname.split("/").pop();
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (protectedPages.includes(currentPage) && !isLoggedIn) {
    window.location.href = "login.html";
  }

  /* =========================
     DASHBOARD USER NAME
  ========================= */
  const studentName = document.getElementById("studentName");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (studentName) studentName.textContent = currentUser ? currentUser.name : "زائر";

  /* =========================
     LOGOUT
  ========================= */
  const logoutBtn = document.getElementById("logoutBtn");
  const logoutItem = document.getElementById("logoutItem");
  if (isLoggedIn && logoutItem) logoutItem.style.display = "block";

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      localStorage.removeItem("isLoggedIn");
      if (logoutItem) logoutItem.style.display = "none";
      window.location.href = "login.html";
    });
  }

  /* =========================
     UPDATE NAV LINKS
  ========================= */
  const loginLink = document.getElementById("loginLink");
  const signupLink = document.getElementById("signupLink");
  const userNameItem = document.getElementById("userName");

  if (isLoggedIn) {
    if (loginLink) loginLink.style.display = "none";
    if (signupLink) signupLink.style.display = "none";
    if (userNameItem && currentUser) {
      userNameItem.style.display = "inline-block";
      userNameItem.textContent = currentUser.name;
    }
  } else {
    if (loginLink) loginLink.style.display = "inline-block";
    if (signupLink) signupLink.style.display = "inline-block";
    if (userNameItem) userNameItem.style.display = "none";
  }

});
