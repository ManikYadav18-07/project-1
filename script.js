// 1. Smooth Scrolling with Header Offset
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); 
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        const headerOffset = navbar.offsetHeight;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    });
});

// 2. Main Action Buttons
document.getElementById("btn-apply").onclick = function() {
    window.open("https://www.commonapp.org/", "_blank"); 
};
document.getElementById("btn-programs").onclick = function() {
    window.open("https://www.coursera.org/", "_blank");
};
document.getElementById("btn-tour").onclick = function() {
    window.open("https://www.youvisit.com/", "_blank");
};
document.getElementById("btn-aid").onclick = function() {
    window.open("https://studentaid.gov/", "_blank"); 
};

// --- NEW FUNCTIONALITY: DYNAMIC MODALS FOR LINKS ---

// Get modal elements
const modal = document.getElementById("info-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".close-btn");

// Get all the links inside the boxes
let listItems = document.querySelectorAll(".box li");

// Loop through each link and add a click event
listItems.forEach(item => {
    item.onclick = function() {
        const linkName = this.innerText; // Gets the text of what they clicked
        
        // Dynamically update the modal text based on what was clicked
        modalTitle.innerText = linkName;
        modalBody.innerHTML = `Welcome to the official portal for <strong>${linkName}</strong>. <br><br> Here you can find specialized resources, contact directories, and specific requirement guidelines tailored to this department.`;
        
        // Show the modal
        modal.style.display = "flex";
    };
});

// Close the modal when the "X" is clicked
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// Close the modal if the user clicks anywhere outside of the white box
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
}