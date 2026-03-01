function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}

function submitForm() {
    alert("Thank you! Your feedback has been submitted successfully.");
    return false; 
}