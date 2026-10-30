async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const messageEl = document.getElementById("message");

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      // লগইন সফল হলে টোকেন সেভ করা
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.name);
      localStorage.setItem("role", data.role);

      showDashboard(data.name, data.role);
    } else {
      messageEl.style.color = "red";
      messageEl.innerText = data.message || "Login failed.";
    }
  } catch (error) {
    console.error("Error:", error);
    messageEl.style.color = "red";
    messageEl.innerText = "Server error. Please check if backend is running.";
  }
}

// ড্যাশবোর্ড দেখানোর ফাংশন
function showDashboard(name, role) {
  document.getElementById("login-container").style.display = "none";
  document.getElementById("dashboard-container").style.display = "block";
  document.getElementById("user-name").innerText = name;
  document.getElementById("user-role").innerText = role;
}

// পেজ রিলোড হলে চেক করবে ইউজার আগে থেকে লগইন করা আছে কিনা
window.onload = function () {
  const savedName = localStorage.getItem("name");
  const savedRole = localStorage.getItem("role");
  if (savedName && savedRole) {
    showDashboard(savedName, savedRole);
  }
};

// লগআউট ফাংশন
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("name");
  localStorage.removeItem("role");
  location.reload(); // পেজ রিলোড হবে
}
