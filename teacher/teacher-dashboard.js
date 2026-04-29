// ================= Teacher Dashboard =================

document.addEventListener("DOMContentLoaded", function () {

  // Get logged in teacher (ONLY ONCE)
  const teacherData = JSON.parse(sessionStorage.getItem("loggedInTeacher"));

  if (!teacherData) {
    window.location.href = "teacher-login.html";
    return;
  }

  const welcome = document.getElementById("welcome");
  const lectureList = document.getElementById("lectureList");

  if (!welcome || !lectureList) {
    console.error("Dashboard elements not found");
    return;
  }

  welcome.innerHTML = `Welcome, <strong>${teacherData.name}</strong>`;

  // ================= Render Lectures =================
  function renderLectures() {
    lectureList.innerHTML = "";

    // always get fresh data from localStorage
    const teachers = JSON.parse(localStorage.getItem("teachers")) || [];

    // find latest teacher object
    const freshTeacher = teachers.find(t => t.id === teacherData.id);

    // fallback to session data
    const lectures =
      freshTeacher && Array.isArray(freshTeacher.lectures)
        ? freshTeacher.lectures
        : Array.isArray(teacherData.lectures)
        ? teacherData.lectures
        : [];

    if (lectures.length === 0) {
      lectureList.innerHTML = "<li>No lectures assigned yet</li>";
      return;
    }

    lectures.forEach(lec => {
      const li = document.createElement("li");

      const className = lec.class ?? lec.className ?? "N/A";
      const subject = lec.subject || "No Subject";
      const from = lec.from || "--";
      const to = lec.to || "--";

      li.innerHTML = `
        <strong>Class:</strong> ${className}<br>
        <strong>Subject:</strong> ${subject}<br>
        <strong>Time:</strong> ${from} - ${to}
      `;

      li.style.marginBottom = "12px";
      lectureList.appendChild(li);
    });
  }

  // initial render (ONLY ONCE)
  renderLectures();

  // auto refresh (admin adds lectures later)
  setInterval(renderLectures, 4000);

});
