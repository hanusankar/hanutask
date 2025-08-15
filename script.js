window.onload = function () {
  alert("Welcome to the Skills Test!");
  updateStudentCount();
};

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMessage = document.getElementById("formMessage");

  if (!name || !email || !message) {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.style.color = "red";
  } else {
    formMessage.textContent = "Form submitted successfully!";
    formMessage.style.color = "green";
  }
});

document.getElementById("themeToggle").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});

function updateStudentCount() {
  const count = document.querySelectorAll("#studentTable tbody tr").length;
  document.getElementById("studentCount").textContent = `Total Students: ${count}`;
}

document.getElementById("addStudentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const age = document.getElementById("studentAge").value.trim();
  const skill = document.getElementById("studentSkill").value.trim();

  if (name && age && skill) {
    const table = document.getElementById("studentTable").getElementsByTagName("tbody")[0];
    const newRow = table.insertRow();
    newRow.innerHTML = `<td>${name}</td><td>${age}</td><td>${skill}</td>`;
    updateStudentCount();
    document.getElementById("addStudentForm").reset();
  }
});
