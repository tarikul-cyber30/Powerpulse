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
      messageEl.style.color = "green";
      messageEl.innerText = `Login Successful! Welcome ${data.name} (${data.role})`;
      localStorage.setItem("token", data.token);
    } else {
      messageEl.style.color = "red";
      // সার্ভার থেকে কোনো মেসেজ না আসলে ডিফল্ট মেসেজ দেখাবে
      messageEl.innerText = data.message || "Login failed. Check credentials.";
    }
  } catch (error) {
    console.error("Error:", error);
    messageEl.style.color = "red";
    messageEl.innerText = "Server error. Please check if backend is running.";
  }
}
