const API_URL = "http://localhost:5000/api";
let currentToken = "";

// ১. লগইন
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("login-message");

  msg.innerText = "Logging in...";
  msg.style.color = "#fbbf24";

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (res.ok) {
      currentToken = data.token;
      showDashboard();
    } else {
      msg.innerText = data.error || "Login failed";
      msg.style.color = "red";
    }
  } catch (err) {
    msg.innerText = "Server error";
    msg.style.color = "red";
  }
}

// ২. ড্যাশবোর্ড দেখানো (শুধু সেকশন হাইড/শো)
function showDashboard() {
  document.getElementById("login-section").style.display = "none";
  document.getElementById("dashboard-section").style.display = "flex";
  document.getElementById("dashboard-section").classList.remove("hidden");

  // লোড ড্যাশবোর্ড স্ট্যাটস
  loadDashboardStats();
}

// ৩. সাইডবার মেনু সুইচ
function showSection(section) {
  document
    .querySelectorAll(".content-section")
    .forEach((el) => el.classList.add("hidden"));
  document.getElementById(`${section}-content`).classList.remove("hidden");

  document
    .querySelectorAll(".sidebar li")
    .forEach((el) => el.classList.remove("active"));
  event.target.classList.add("active");

  if (section === "dashboard") loadDashboardStats();
  if (section === "incidents") loadIncidents();
  if (section === "complaints") loadComplaints();
  if (section === "users") loadUsers();
}

// ৪. ড্যাশবোর্ড স্ট্যাটস লোড
async function loadDashboardStats() {
  try {
    document.getElementById("stat-outages").innerText = "1";
    document.getElementById("stat-complaints").innerText = "2";
    document.getElementById("stat-users").innerText = "3";

    const res = await fetch(`${API_URL}/incidents`, {
      headers: { Authorization: `Bearer ${currentToken}` },
    });
    const incidents = await res.json();
    const latestDiv = document.getElementById("latest-incidents-list");
    latestDiv.innerHTML = "";

    if (incidents && incidents.length > 0) {
      incidents.slice(0, 3).forEach((inc) => {
        latestDiv.innerHTML += `
                    <div style="padding: 10px; border-bottom: 1px solid #e2e8f0;">
                        <strong style="color: ${inc.classification === "confirmed" ? "#10b981" : "#f59e0b"};">${inc.classification.toUpperCase()}</strong> - ${inc.area}, ${inc.zone} (${inc.confidence_score}%)
                    </div>
                `;
      });
    } else {
      latestDiv.innerHTML = "<p>No incidents found.</p>";
    }
  } catch (e) {
    console.error(e);
  }
}

// ৫. ইনসিডেন্ট লোড
async function loadIncidents() {
  const container = document.getElementById("incidents-table-container");
  container.innerHTML = "<p>Loading...</p>";
  try {
    const res = await fetch(`${API_URL}/incidents`, {
      headers: { Authorization: `Bearer ${currentToken}` },
    });
    const incidents = await res.json();

    let html = `<table><tr><th>ID</th><th>Location</th><th>Score</th><th>Status</th><th>Action</th></tr>`;
    incidents.forEach((inc) => {
      html += `<tr>
                <td>#${inc.incident_id}</td>
                <td>${inc.area}, ${inc.zone}</td>
                <td><strong style="color: ${inc.confidence_score >= 70 ? "#10b981" : "#f59e0b"};">${inc.confidence_score}%</strong></td>
                <td>${inc.status.toUpperCase()}</td>
                <td><button class="action-btn" onclick="alert('Manual Confirm Logic Here')">Confirm</button></td>
            </tr>`;
    });
    html += `</table>`;
    container.innerHTML = html;
  } catch (e) {
    container.innerHTML = "<p>Error loading incidents</p>";
  }
}

// ৬. কমপ্লেইন লোড
async function loadComplaints() {
  const container = document.getElementById("complaints-table-container");
  container.innerHTML = "<p>Loading...</p>";
  try {
    const res = await fetch(`${API_URL}/auth/complaints`, {
      headers: { Authorization: `Bearer ${currentToken}` },
    });
    const complaints = await res.json();

    let html = `<table><tr><th>ID</th><th>Category</th><th>Status</th><th>Action</th></tr>`;
    complaints.forEach((c) => {
      html += `<tr>
                <td>#${c.complaint_id}</td>
                <td>${c.category}</td>
                <td>${c.status.toUpperCase()}</td>
                <td><button class="action-btn" onclick="alert('Assign Technician Logic')">Assign</button></td>
            </tr>`;
    });
    html += `</table>`;
    container.innerHTML = html;
  } catch (e) {
    container.innerHTML = "<p>Error loading complaints</p>";
  }
}

// ৭. ইউজার লোড
async function loadUsers() {
  const container = document.getElementById("users-table-container");
  container.innerHTML = "<p>Loading...</p>";
  try {
    const res = await fetch(`${API_URL}/auth/users`, {
      headers: { Authorization: `Bearer ${currentToken}` },
    });
    const users = await res.json();

    let html = `<table><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th></tr>`;
    users.forEach((u) => {
      html += `<tr>
                <td>${u.user_id}</td>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
            </tr>`;
    });
    html += `</table>`;
    container.innerHTML = html;
  } catch (e) {
    container.innerHTML = "<p>Error loading users</p>";
  }
}

// ৮. লগআউট
function logout() {
  currentToken = "";
  document.getElementById("dashboard-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
}
