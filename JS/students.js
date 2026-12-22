// DOM Element
const addBtn = document.querySelector(".add-btn");
const modalOverlay = document.querySelector(".modal-overlay");
const closeModalBtn = document.querySelector(".form-header button");
const cancelBtn = document.querySelector(".close-btn");
const studentForm = document.querySelector(".register-student");

// Array
const students = [];
const studentTableBody = document.querySelector("#studentsTableBody");
const studentIdInput = document.querySelector("#studentId");

const dateOfBirthInput = document.getElementById("dateOfBirth");
const datePicker = document.getElementById("datePicker");
const cancelDateBtn = document.getElementById("cancelDate");
const applyDateBtn = document.getElementById("applyDate");
const guardianNameInput = document.querySelector("#guardianName");

const dayList = document.getElementById("dayList");
const monthList = document.getElementById("monthList");
const yearList = document.getElementById("yearList");

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const admissionDateInput = document.querySelector("#admissionDate");


// Functions 
function openModalOverlay(){
  modalOverlay.classList.add("active");
  studentIdInput.value = `STU${String(students.length + 1).padStart(3, "0")}`

  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  admissionDateInput.value = `${year}-${month}-${day}`;
}

function closeModalOverlay(){
  modalOverlay.classList.remove("active");
  closeDatePicker();
  selectedDay = "";
  selectedMonth = "";
  selectedYear = "";
  studentForm.reset();
}

function handleOverlayClick(event){
  if(event.target === modalOverlay){
    closeModalOverlay();
  }
}

function handleKeyDown(event){
  if(event.key === "Escape"){
    if(datePicker.classList.contains("show")){
      closeDatePicker();
      return
    }
    closeModalOverlay();
  }
}

guardianNameInput.addEventListener("input", function(){
  const value = guardianNameInput.value;

  guardianNameInput.value = value
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
});

function openDatePicker() {
  datePicker.classList.add("show");
  const today = new Date();

  selectedDay = selectedDay || today.getDate();
  selectedMonth = selectedMonth || monthNames[today.getMonth()];
  selectedYear = selectedYear || today.getFullYear();

  updateDays();
  
  highlight(monthList, selectedMonth);
  highlight(yearList, selectedYear);
}

function highlight(list, value) {
  list.querySelectorAll(".date-item").forEach(item => {
    const isActive = item.textContent === String(value);
    item.classList.toggle("active", isActive);

    if (isActive) {
      item.scrollIntoView({ block: "center" });
    }
  });
}

function closeDatePicker(){
  datePicker.classList.remove("show");
}

monthNames.forEach(function(month){
  const monthNamesEl = document.createElement("div");
  monthNamesEl.className = "date-item";
  monthNamesEl.textContent = month;
  monthList.appendChild(monthNamesEl);
});

for ( let day = 1; day <= 31; day++){
  const dayEl = document.createElement("div");
  dayEl.textContent = day;
  dayEl.className = "date-item";
  dayList.appendChild(dayEl);
}

for ( let year = new Date().getFullYear(); year >= 1980; year--){
  const yearEl = document.createElement("div");
  yearEl.textContent = year;
  yearEl.className = "date-item";
  yearList.appendChild(yearEl);
}

function makeSelectDate(list){
  list.addEventListener("click", event => {
    const item = event.target.closest(".date-item");
    if(!item) return;
    if (list === dayList){
      if (
        Number(selectedYear) === new Date().getFullYear() &&
        monthNames.indexOf(selectedMonth) === new Date().getMonth() &&
        Number(item.textContent) > new Date().getDate()) {
        return;
      }
    }
    if (list === monthList){
      if (
        Number(selectedYear) === new Date().getFullYear() &&
        monthNames.indexOf(item.textContent) > new Date().getMonth()) {
        return;
      }
    }
    if (list === yearList){
      if (
      Number(item.textContent) === new Date().getFullYear() &&
      monthNames.indexOf(selectedMonth) > new Date().getMonth()){
        return;
      }
    }
   
    list.querySelectorAll(".date-item").forEach(
      remove => remove.classList.remove("active"));
    item.classList.add("active");

    if (list === dayList){
      selectedDay = item.textContent;
    }
    if (list === monthList){
      selectedMonth = item.textContent;
      updateDays();
    }
    if (list === yearList){
      selectedYear = item.textContent;
      updateDays();
    }
  });
}

let selectedDay = "";
let selectedMonth = "";
let selectedYear = "";

applyDateBtn.addEventListener("click", function(){
  if (!selectedDay || !selectedMonth || !selectedYear){
  return;
  }
  
  const selectedDate = [
   selectedDay,
   selectedMonth,
   selectedYear 
];
  const fullDate = selectedDate.join(" ");
  dateOfBirthInput.value = fullDate;
  closeDatePicker();
})

makeSelectDate(dayList);
makeSelectDate(monthList);
makeSelectDate(yearList);

function handleCancelDate(){
  if (dateOfBirthInput.value !== ""){
    const appliedDate = dateOfBirthInput.value.split(" ")
    selectedDay = appliedDate[0];
    selectedMonth = appliedDate[1]; 
    selectedYear = appliedDate[2];
  }else{
    const today = new Date();
    
    selectedDay = today.getDate();
    selectedMonth = monthNames[today.getMonth()];
    selectedYear = today.getFullYear();
  }
  updateDays();
  highlight(monthList, selectedMonth);
  highlight(yearList, selectedYear);

  closeDatePicker();
}

function isLeapYear(year){
  return (year % 400 === 0) ||
    (year % 4 === 0 && year % 100 !== 0);
}

function getDaysInMonth(month, year){
  if (month === "February"){
    if (isLeapYear(year)){
      return 29;
    }else{
      return 28;
    }
  }
  else if (month === "April" || month === "June" || 
    month === "September" || month === "November"){
    return 30;
  }else{
    return 31;
  }
}

function updateDays(){
  const today = new Date();
  const totalDays = getDaysInMonth(selectedMonth, selectedYear);
  dayList.innerHTML = "";

  for ( let day = 1; day <= totalDays; day++){
    const dayEl = document.createElement("div");
    dayEl.textContent = day;
    dayEl.className = "date-item";
    dayList.appendChild(dayEl);
  }
  if (Number(selectedDay) > totalDays){
    selectedDay = "";
    dayList.querySelectorAll(".date-item").forEach(item => {
      item.classList.remove("active");
    });
  }
  if (selectedDay !== ""){
    if (Number(selectedYear) === today.getFullYear() && 
        monthNames.indexOf(selectedMonth) === today.getMonth() &&
        Number(selectedDay) >  today.getDate()){
      selectedDay = "";
      
    }else{
      highlight(dayList, selectedDay);
      }
  }
}

function handleFormSubmit(event){
  event.preventDefault();

  const formData = new FormData(studentForm);
  /* Personal Information */
  const firstName = formData.get("firstName");
  const middleName = formData.get("middleName");
  const lastName = formData.get("lastName");
  const dateOfBirth = formData.get("dateOfBirth");
  const gender = formData.get("gender");

  /* Academic Information */
  const studentId = studentIdInput.value;
  const schoolLevel = formData.get("schoolLevel");
  const studentClass = formData.get("studentClass");
  const admissionDate = formData.get("admissionDate");
  const academicYear = formData.get("academicYear");

  /* Parent/Guardian Information */  
  const guardianName = formData.get("guardianName");
  const relationship = formData.get("relationship");
  const guardianPhone = formData.get("guardianPhone");
  const guardianEmail = formData.get("guardianEmail");
  const guardianAddress = formData.get("guardianAddress");

  const student = {
    firstName, 
    middleName,
    lastName, 
    dateOfBirth, 
    gender,

    studentId,
    schoolLevel, 
    studentClass,
    admissionDate, 
    academicYear,

    guardianName, 
    relationship, 
    guardianPhone, 
    guardianEmail, 
    guardianAddress,
  }
  students.push(student);
  
  const nameParts= [
    firstName,
    middleName,
    lastName,
  ]

  const fullName= nameParts.filter(Boolean).join(" ")

  const studentIdCell = document.createElement("td");
  studentIdCell.textContent = studentId;

  const studentFullNameCell = document.createElement("td");
  studentFullNameCell.textContent = fullName;

  const studentClassCell = document.createElement("td");
  studentClassCell.textContent = studentClass;

  const studentGenderCell = document.createElement("td");
  studentGenderCell.textContent = gender;

  const statusCell = document.createElement("td");
  const statusBadge = document.createElement("span");
  statusBadge.textContent = "Active";
  statusBadge.className = "status-badge";
  statusCell.appendChild(statusBadge);

  const actionCell = document.createElement("td");
  const viewBtn = document.createElement("button");
  viewBtn.className = "view-btn";
  viewBtn.type = "button";
  const viewIcon = document.createElement("img");
  viewIcon.src = "assets/icons/view.svg";
  viewIcon.alt = "View student";
  viewBtn.appendChild(viewIcon);
  
  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.type = "button";
  const editIcon = document.createElement("img");
  editIcon.src = "assets/icons/edit.svg";
  editIcon.alt = "Edit student";
  editBtn.appendChild(editIcon);
  
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  const deleteIcon = document.createElement("img");
  deleteIcon.src = "assets/icons/delete.svg";
  deleteIcon.alt = "Delete student";
  deleteBtn.appendChild(deleteIcon);
 
  actionCell.appendChild(viewBtn);
  actionCell.appendChild(editBtn);
  actionCell.appendChild(deleteBtn);


  const studentRow = document.createElement("tr");
  studentRow.appendChild(studentIdCell);
  studentRow.appendChild(studentFullNameCell);
  studentRow.appendChild(studentClassCell);
  studentRow.appendChild(studentGenderCell);
  studentRow.appendChild(statusCell);
  studentRow.appendChild(actionCell);

  studentTableBody.appendChild(studentRow);
  closeModalOverlay();
}


/* Add Event Listeners */
addBtn.addEventListener("click", openModalOverlay);
closeModalBtn.addEventListener("click", closeModalOverlay);
cancelBtn.addEventListener("click", closeModalOverlay);
modalOverlay.addEventListener("click", handleOverlayClick);
document.addEventListener("keydown", handleKeyDown);
studentForm.addEventListener("submit", handleFormSubmit);
dateOfBirthInput.addEventListener("click", openDatePicker);
cancelDateBtn.addEventListener("click", handleCancelDate);
document.addEventListener("click", event => {
  if (! datePicker.contains(event.target) &&
      ! dateOfBirthInput.contains(event.target)){
    closeDatePicker();
  }
});