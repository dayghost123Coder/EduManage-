/* DOM Element */
const sidebar = document.querySelector(".sidebar");
const toggle = document.querySelector(".menu-toggle");
const overLay = document.querySelector(".sidebar-overlay");
const closeBtn = document.querySelector(".sidebar-close");
//Select all navigation links inside the EduManage sidebar.
const navLinks= document.querySelectorAll(".nav-link");

/* User.profile */
const profileToggle = document.querySelector(".profile-toggle");
const profileDropdown = document.querySelector(".profile-dropdown");
const userProfile = document.querySelector(".user-profile");


/* Functions */
function openMenu() {
  sidebar.classList.add("active");
  overLay.classList.add("active");
}

function closeMenu() {
  sidebar.classList.remove("active");
  overLay.classList.remove("active");
  closeDropdown();
}

navLinks.forEach(
  function(link){
    link.addEventListener("click", function(){
      // Remove the active class from all navigation links./**/
      navLinks.forEach(function(active){
        active.classList.remove("active");
      });
      link.classList.add("active");
      closeMenu();
    });
  }
);

function toggleDropdown(){
  profileDropdown.classList.toggle("active");
  profileToggle.classList.toggle("active");

  if (profileDropdown.classList.contains("active")) {
    profileToggle.setAttribute("aria-expanded", "true");
  } else {
    profileToggle.setAttribute("aria-expanded", "false");
  }
}

function closeDropdown(){
  profileToggle.classList.remove("active");
  profileDropdown.classList.remove("active");
  profileToggle.setAttribute("aria-expanded", "false");
}


/* Add Event Listeners */
toggle.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
overLay.addEventListener("click", closeMenu);
profileToggle.addEventListener("click", toggleDropdown);
document.addEventListener("click", function(event){
  if(!
    userProfile.contains(event.target)
  ){
    closeDropdown();
  }
})
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});
