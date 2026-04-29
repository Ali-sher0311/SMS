// Get logged-in student
const student = JSON.parse(sessionStorage.getItem("loggedInStudent"));

if (!student) {
  alert("Please login first");
  window.location.href = "student-login.html";
}

// Show student info
const studentInfo = document.getElementById("studentInfo");
studentInfo.innerHTML = `
  <p><strong>Name:</strong> ${student.name}</p>
  <p><strong>Roll Number:</strong> ${student.rollNumber}</p>
  <p><strong>Class:</strong> ${student.class}</p>
`;

// Show homework for student's class
const homeworkList = document.getElementById("homeworkList");
const allHomework = JSON.parse(localStorage.getItem("homework")) || [];

// Filter by student's class
const classHomework = allHomework.filter(hw => hw.className == student.class);

if (classHomework.length === 0) {
  homeworkList.innerHTML = "<li>No homework assigned for your class yet</li>";
} else {
  classHomework.forEach(hw => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${hw.title}</strong> | Date: ${hw.date}<br>${hw.description}<hr>`;
    homeworkList.appendChild(li);
  });
}
