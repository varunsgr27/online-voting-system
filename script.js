// ===== DARK MODE =====
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
});

// ===== REGISTER (MULTI USER) =====
// ===== REGISTER (MULTI USER) =====
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const voterId = document.getElementById("voterId").value.trim();
    const age = document.getElementById("age").value;

    if (age < 18) {
      alert("Age must be 18 or above");
      return;
    }

    let users = JSON.parse(localStorage.getItem("USERS")) || [];

    if (users.includes(voterId)) {
      alert("Voter already registered");
      return;
    }

    users.push(voterId);
    localStorage.setItem("USERS", JSON.stringify(users));

    document.getElementById("msg").classList.remove("d-none");
    registerForm.reset();
  });
}


// ===== LOGIN =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("USERS")) || [];
    if (users.includes(loginId.value)) {
      localStorage.setItem("CURRENT_USER", loginId.value);
      window.location.href = "vote.html";
    } else alert("Not registered");
  });
}

// ===== VOTE (PREVENT DOUBLE) =====
let votes = JSON.parse(localStorage.getItem("VOTES")) || { "Candidate A":0,"Candidate B":0,"Candidate C":0 };
const voteForm = document.getElementById("voteForm");
if (voteForm) {
  const current = localStorage.getItem("CURRENT_USER");
  let voted = JSON.parse(localStorage.getItem("VOTED_USERS")) || [];
  if (voted.includes(current)) window.location.href = "result.html";

  voteForm.addEventListener("submit", e => {
    e.preventDefault();
    const choice = document.querySelector('input[name="vote"]:checked').value;
    votes[choice]++; voted.push(current);
    localStorage.setItem("VOTES", JSON.stringify(votes));
    localStorage.setItem("VOTED_USERS", JSON.stringify(voted));
    window.location.href = "result.html";
  });
}

// ===== RESULTS CHART =====
function showResults() {
  const data = JSON.parse(localStorage.getItem("VOTES"));
  if (!data) return;
  new Chart(document.getElementById("voteChart"), {
    type: "bar",
    data: { labels: Object.keys(data), datasets: [{ label:"Votes", data:Object.values(data) }] }
  });
}

// ===== ADMIN LOGIN =====
const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", e => {
    e.preventDefault();
    if (adminUser.value==="admin" && adminPass.value==="admin123") {
      localStorage.setItem("ADMIN","true");
      window.location.href="admin.html";
    } else alert("Invalid admin");
  });
}

// ===== ADMIN PANEL =====
function loadAdminResults() {
  const list = document.getElementById("adminResultList");
  const data = JSON.parse(localStorage.getItem("VOTES")) || {};
  for (let c in data) {
    const li=document.createElement("li");
    li.className="list-group-item";
    li.textContent=`${c} : ${data[c]} votes`;
    list.appendChild(li);
  }
}
function resetElection() {
  if(confirm("Reset election?")) {
    localStorage.clear();
    alert("Election reset");
    location.reload();
  }
}
