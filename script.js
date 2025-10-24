// Show section
function showSection(sectionId) {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => sec.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}

// Initial load
window.onload = function() {
  showSection('home');
};

// Login function
function login() {
  const email = document.getElementById("email").value;
  alert(`Logged in as ${email}`);
}

// Signup function
function signup() {
  const email = document.getElementById("email").value;
  alert(`Signed up as ${email}`);
}

// Add trip function
function addTrip() {
  const dest = document.getElementById("destination").value;
  const start = document.getElementById("start-date").value;
  const end = document.getElementById("end-date").value;
  const notes = document.getElementById("notes").value;

  if (!dest) {
    alert("Please enter a destination.");
    return;
  }

  const tripContainer = document.getElementById("trips-container");
  const div = document.createElement("div");
  div.className = "trip";
  div.innerHTML = `<h3>${dest}</h3>
                   <p>Start: ${start || "N/A"} | End: ${end || "N/A"}</p>
                   <p>Notes: ${notes || "None"}</p>`;
  tripContainer.appendChild(div);

  document.getElementById("destination").value = "";
  document.getElementById("start-date").value = "";
  document.getElementById("end-date").value = "";
  document.getElementById("notes").value = "";
}

// Logout function
function logout() {
  alert("Logged out");
  showSection("home");
}
