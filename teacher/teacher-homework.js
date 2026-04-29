const hwList = document.getElementById("hwList");
const hwSummaryList = document.getElementById("hwSummaryList");
const classSelect = document.getElementById("classSelect");

// Teacher info from login
const teacherData = JSON.parse(sessionStorage.getItem("loggedInTeacher"));
if (!teacherData) {
  alert("Please login first");
  window.location.href = "teacher-login.html";
}

// ---------- Helpers ----------
function getHomework() {
  return JSON.parse(localStorage.getItem("homework")) || [];
}

// ---------- Add Homework ----------
function addHomework() {
  const title = document.getElementById("hwTitle").value.trim();
  const description = document.getElementById("hwDescription").value.trim();
  const className = document.getElementById("hwClass").value.trim();
  const date = document.getElementById("hwDate").value;

  if (!title || !description || !className || !date) {
    alert("Fill all fields");
    return;
  }

  const homework = getHomework();

  homework.push({
    id: Date.now(),
    title,
    description,
    className,
    date,
    teacherId: teacherData.id
  });

  localStorage.setItem("homework", JSON.stringify(homework));

  // Reset form
  document.getElementById("hwTitle").value = "";
  document.getElementById("hwDescription").value = "";
  document.getElementById("hwClass").value = "";
  document.getElementById("hwDate").value = "";

  renderClassDropdown();
  renderHomework();
  renderHomeworkSummary();
}

// ---------- Render Class Dropdown ----------
function renderClassDropdown() {
  const homework = getHomework().filter(hw => hw.teacherId === teacherData.id);
  const classes = [...new Set(homework.map(hw => hw.className))];
  classSelect.innerHTML = '<option value="">Select Class</option>';
  classes.forEach(c => {
    const option = document.createElement("option");
    option.value = c;
    option.textContent = "Class " + c;
    classSelect.appendChild(option);
  });
}

// ---------- Filter Homework by Selected Class ----------
function filterHomework() {
  const selectedClass = classSelect.value;
  const homework = getHomework().filter(hw => hw.teacherId === teacherData.id);
  const filteredHW = selectedClass ? homework.filter(hw => hw.className === selectedClass) : homework;

  hwList.innerHTML = "";
  if (filteredHW.length === 0) {
    hwList.innerHTML = "<li>No homework for selected class</li>";
    return;
  }

  filteredHW.forEach(hw => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${hw.title}</strong> | Class: ${hw.className} | Date: ${hw.date}<br>
      ${hw.description}<br>
      <button onclick="editHomework(${hw.id})">Edit</button>
      <button onclick="deleteHomework(${hw.id})">Delete</button>
      <hr>
    `;
    hwList.appendChild(li);
  });
} 

// ---------- Assigned Homework Summary ----------
function renderHomeworkSummary() {
  const homework = getHomework().filter(hw => hw.teacherId === teacherData.id);
  const classes = [...new Set(homework.map(hw => hw.className))];

  hwSummaryList.innerHTML = "";
  if (classes.length === 0) {
    hwSummaryList.innerHTML = "<li>No homework assigned yet</li>";
    return;
  }

  classes.forEach(c => {
    const count = homework.filter(hw => hw.className === c).length;
    const li = document.createElement("li");
    li.textContent = `Class ${c} → ${count} homework(s) assigned`;
    hwSummaryList.appendChild(li);
  });
}

// ---------- Edit Homework ----------
function editHomework(id) {
  const homework = getHomework();
  const hw = homework.find(h => h.id === id);
  if (!hw) return;

  const newTitle = prompt("Title:", hw.title);
  const newDesc = prompt("Description:", hw.description);
  const newClass = prompt("Class Number:", hw.className);
  const newDate = prompt("Date (YYYY-MM-DD):", hw.date);

  if (!newTitle || !newDesc || !newClass || !newDate) return;

  hw.title = newTitle;
  hw.description = newDesc;
  hw.className = newClass;
  hw.date = newDate;

  localStorage.setItem("homework", JSON.stringify(homework));
  renderClassDropdown();
  filterHomework();
  renderHomeworkSummary();
}

// ---------- Delete Homework ----------
function deleteHomework(id) {
  let homework = getHomework();
  homework = homework.filter(hw => hw.id !== id);
  localStorage.setItem("homework", JSON.stringify(homework));
  renderClassDropdown();
  filterHomework();
  renderHomeworkSummary();
}

// ---------- Initial Load ----------
renderClassDropdown();
filterHomework();
renderHomeworkSummary();
