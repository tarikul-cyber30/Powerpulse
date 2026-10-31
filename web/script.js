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

function showDashboard(name, role) {
  document.getElementById("login-container").style.display = "none";
  document.getElementById("dashboard-container").style.display = "block";
  document.getElementById("user-name").innerText = name;
  document.getElementById("user-role").innerText = role;
}

window.onload = function () {
  const savedName = localStorage.getItem("name");
  const savedRole = localStorage.getItem("role");
  if (savedName && savedRole) {
    showDashboard(savedName, savedRole);
  }
};

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("name");
  localStorage.removeItem("role");
  location.reload();
}

// নতুন যোগ করা ফাংশন: সব ইউজার লিস্ট লোড করা
async function loadUsers() {
  const token = localStorage.getItem("token");
  const userListDiv = document.getElementById("user-list");

  try {
    const response = await fetch("http://localhost:5000/api/auth/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (response.ok) {
      let tableHTML = `
                <h3 style="color: #facc15; margin-top: 20px;">All Users</h3>
                <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                    <tr style="background-color: #1e293b;">
                        <th style="padding: 10px; border: 1px solid #334155;">ID</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Name</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Email</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Role</th>
                    </tr>
            `;

      result.data.forEach((user) => {
        tableHTML += `
                    <tr style="background-color: #0f172a;">
                        <td style="padding: 10px; border: 1px solid #334155;">${user.user_id}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${user.name}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${user.email}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${user.role}</td>
                    </tr>
                `;
      });

      tableHTML += `</table>`;
      userListDiv.innerHTML = tableHTML;
    } else {
      userListDiv.innerHTML = `<p style="color: red;">Error: ${result.message}</p>`;
    }
  } catch (error) {
    console.error(error);
    userListDiv.innerHTML = `<p style="color: red;">Server error</p>`;
  }
}
// সব কমপ্লেইন লোড করার ফাংশন
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const messageEl = document.getElementById("message");

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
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

function showDashboard(name, role) {
  document.getElementById("login-container").style.display = "none";
  document.getElementById("dashboard-container").style.display = "block";
  document.getElementById("user-name").innerText = name;
  document.getElementById("user-role").innerText = role;
}

window.onload = function () {
  const savedName = localStorage.getItem("name");
  const savedRole = localStorage.getItem("role");
  if (savedName && savedRole) {
    showDashboard(savedName, savedRole);
  }
};

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("name");
  localStorage.removeItem("role");
  location.reload();
}

// সব ইউজার লোড করার ফাংশন
async function loadUsers() {
  const token = localStorage.getItem("token");
  const userListDiv = document.getElementById("user-list");

  try {
    const response = await fetch("http://localhost:5000/api/auth/users", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const result = await response.json();

    if (response.ok) {
      let tableHTML = `
                <h3 style="color: #facc15; margin-top: 20px;">All Users</h3>
                <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                    <tr style="background-color: #1e293b;">
                        <th style="padding: 10px; border: 1px solid #334155;">ID</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Name</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Email</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Role</th>
                    </tr>
            `;

      result.data.forEach((user) => {
        tableHTML += `
                    <tr style="background-color: #0f172a;">
                        <td style="padding: 10px; border: 1px solid #334155;">${user.user_id}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${user.name}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${user.email}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${user.role}</td>
                    </tr>
                `;
      });

      tableHTML += `</table>`;
      userListDiv.innerHTML = tableHTML;
    } else {
      userListDiv.innerHTML = `<p style="color: red;">Error: ${result.message}</p>`;
    }
  } catch (error) {
    console.error(error);
    userListDiv.innerHTML = `<p style="color: red;">Server error</p>`;
  }
}

// সব কমপ্লেইন লোড করার ফাংশন
async function loadComplaints() {
  const token = localStorage.getItem("token");
  const userListDiv = document.getElementById("user-list");

  try {
    const response = await fetch("http://localhost:5000/api/auth/complaints", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const result = await response.json();

    if (response.ok) {
      if (result.data.length === 0) {
        userListDiv.innerHTML = `<p style="color: #facc15;">No complaints found.</p>`;
        return;
      }

      let tableHTML = `
                <h3 style="color: #facc15; margin-top: 20px;">All Complaints</h3>
                <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                    <tr style="background-color: #1e293b;">
                        <th style="padding: 10px; border: 1px solid #334155;">ID</th>
                        <th style="padding: 10px; border: 1px solid #334155;">User ID</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Category</th>
                        <th style="padding: 10px; border: 1px solid #334155;">Status</th>
                    </tr>
            `;

      result.data.forEach((complaint) => {
        tableHTML += `
                    <tr style="background-color: #0f172a;">
                        <td style="padding: 10px; border: 1px solid #334155;">${complaint.complaint_id}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${complaint.user_id}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">${complaint.category}</td>
                        <td style="padding: 10px; border: 1px solid #334155;">
                            <select onchange="updateStatus(${complaint.complaint_id}, this.value)" style="padding: 5px; border-radius: 5px;">
                                <option value="pending" ${complaint.status === "pending" ? "selected" : ""}>Pending</option>
                                <option value="assigned" ${complaint.status === "assigned" ? "selected" : ""}>Assigned</option>
                                <option value="investigating" ${complaint.status === "investigating" ? "selected" : ""}>Investigating</option>
                                <option value="repairing" ${complaint.status === "repairing" ? "selected" : ""}>Repairing</option>
                                <option value="resolved" ${complaint.status === "resolved" ? "selected" : ""}>Resolved</option>
                            </select>
                        </td>
                    </tr>
                `;
      });

      tableHTML += `</table>`;
      userListDiv.innerHTML = tableHTML;
    } else {
      userListDiv.innerHTML = `<p style="color: red;">Error: ${result.message}</p>`;
    }
  } catch (error) {
    console.error(error);
    userListDiv.innerHTML = `<p style="color: red;">Server error</p>`;
  }
}

// স্ট্যাটাস আপডেট করার ফাংশন
async function updateStatus(complaintId, newStatus) {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      `http://localhost:5000/api/auth/complaints/${complaintId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      },
    );

    if (response.ok) {
      alert("Status updated successfully!");
    } else {
      const data = await response.json();
      alert("Failed: " + data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Server error");
  }
}
