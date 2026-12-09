/* DOM Element */
const addBtn = document.querySelector(".add-btn");
const modalOverlay = document.querySelector(".modal-overlay");
const closeModalBtn = document.querySelector(".form-header button");
const cancelBtn = document.querySelector(".close-btn");
const studentForm = document.querySelector(".register-student");

/* Array*/
const students = []

const studentTableBody = document.querySelector("#studentsTableBody");

/* Functions */
function openModalOverlay(){
  modalOverlay.classList.add("active");
  const studentIdInput = document.querySelector("#studentId");
  studentIdInput.value = `STU${String(students.length + 1).padStart(3, "0")}`
}

function closeModalOverlay(){
  modalOverlay.classList.remove("active");
  studentForm.reset();
}

function handleOverlayClick(event){
  if(event.target === modalOverlay){
    closeModalOverlay();
  }
}

function handleKeyDown(event){
  if(event.key === "Escape"){
    closeModalOverlay();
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
  const studentId = `STU${String(students.length + 1).padStart(3, "0")}`;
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
  const studentRow= `
  <tr>
    <td>${studentId}</td>
    <td>${fullName}</td>
    <td>${studentClass}</td>
    <td>${gender}</td>
    <td>
      <span class="status-badge">Active</span></td>
    <td>
      <button type="button"  aria-label="View student">
        <img src="assets/icons/view.svg" alt="">
      </button>

      <button type="button"  aria-label="Edit student">
        <img src="assets/icons/edit.svg" alt="">
      </button>

      <button type="button"  aria-label="Delete student">
        <img src="assets/icons/delete.svg" alt="">
      </button>                  
    </td>
  </tr>
  `;
  studentTableBody.insertAdjacentHTML("beforeend", studentRow);

  studentForm.reset();
  closeModalOverlay();
  console.log(students)
}


/* Add Event Listeners */
addBtn.addEventListener("click", openModalOverlay);
closeModalBtn.addEventListener("click", closeModalOverlay);
cancelBtn.addEventListener("click", closeModalOverlay);
modalOverlay.addEventListener("click", handleOverlayClick);
document.addEventListener("keydown", handleKeyDown);
studentForm.addEventListener("submit", handleFormSubmit);

console.log("working")
console.log(studentTableBody);
console.log(typeof studentTableBody);

