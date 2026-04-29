// ================= Student Complaints =================

// NOTE:
// "student" object student-dashboard.js se already available hai
// Yahan dobara declare nahi karna

const notificationsList = document.getElementById("studentNotifications");

// ---------- Submit Complaint ----------
function submitComplaint() {
  const text = document.getElementById("complaintText").value.trim();
  if (!text) {
    alert("Enter your complaint");
    return;
  }

  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  complaints.push({
    id: Date.now(),
    studentName: student.name,
    rollNumber: student.rollNumber,
    class: student.class,
    complaint: text,
    resolved: false
  });

  localStorage.setItem("complaints", JSON.stringify(complaints));
  document.getElementById("complaintText").value = "";

  alert("Complaint submitted successfully!");
  loadNotifications();
}

// ---------- Load Notifications ----------
function loadNotifications() {
  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  notificationsList.innerHTML = "";

  // only resolved complaints for this student
  const resolvedComplaints = complaints.filter(
    c => c.rollNumber == student.rollNumber && c.resolved
  );

  resolvedComplaints.forEach(c => {
    const li = document.createElement("li");
    li.innerText = `Your complaint is resolved: "${c.complaint}"`;
    notificationsList.appendChild(li);
  });

  // remove resolved complaints after showing
  const remainingComplaints = complaints.filter(
    c => !(c.rollNumber == student.rollNumber && c.resolved)
  );

  localStorage.setItem("complaints", JSON.stringify(remainingComplaints));
}

// Initial load
loadNotifications();
