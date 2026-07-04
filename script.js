const burger = document.getElementById("burger");
const nav = document.getElementById("navLinks");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";

}

});

});

sections.forEach(section => {

section.style.opacity = "0";
section.style.transform = "translateY(50px)";
section.style.transition = "1s";

observer.observe(section);
const buttons = document.querySelectorAll(".menu-buttons button");
const categories = document.querySelectorAll(".category");

buttons.forEach((button, index) => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));
        categories.forEach(cat => cat.classList.remove("active"));

        button.classList.add("active");
        categories[index].classList.add("active");

    });

});

});