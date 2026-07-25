// Welcome Message
window.onload = function () {
    alert("Welcome to Student Management System");
};
// Header Shadow on Scroll
window.addEventListener("scroll", function () {
    let header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
    }
    else {
        header.style.boxShadow = "none";
    }
});
// Smooth Scroll for Get Started Button
let button = document.querySelector(".hero button");
if(button){
button.addEventListener("click", function(){
    document.querySelector(".features").scrollIntoView({
        behavior:"smooth"
    });
});
}
// Contact Form Validation
let form = document.querySelector("form");
if(form){
form.addEventListener("submit", function(e){
    let inputs = form.querySelectorAll("input, textarea");
    let valid = true;
    inputs.forEach(function(input){
        if(input.value.trim() === ""){
            valid = false;
        }
    });
    if(!valid){
        e.preventDefault();
        alert("Please fill all fields.");
    }
    else{

        alert("Form Submitted Successfully!");
    }
});
}