const toggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
navLinks.classList.toggle("active");
});



/* ===== Animation compteur ===== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

const updateCounter = () => {

const target = +counter.getAttribute("data-target");
const current = +counter.innerText;

const increment = target / 100;

if(current < target){
counter.innerText = Math.ceil(current + increment);
setTimeout(updateCounter, 20);
}
else{
counter.innerText = target + "+";
}

};

updateCounter();

});



/* ================= ANNEE AUTOMATIQUE FOOTER ================= */

document.getElementById("year").textContent = new Date().getFullYear();



/* Animation timeline */

const timelineItems = document.querySelectorAll(".timeline-item");

window.addEventListener("scroll", () => {

    timelineItems.forEach(item => {

        const top = item.getBoundingClientRect().top;
        const trigger = window.innerHeight * 0.85;

        if(top < trigger){
            item.classList.add("show");
        }

    });

});




const filterBtns = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".galerie-item");

filterBtns.forEach(btn => {

btn.addEventListener("click", () => {

document.querySelector(".filter-btn.active").classList.remove("active");
btn.classList.add("active");

let filter = btn.getAttribute("data-filter");

items.forEach(item => {

if(filter === "all" || item.dataset.category === filter){
item.style.display = "block";
}else{
item.style.display = "none";
}

});

});

});

