/* ==========================
   MOBILE MENU
========================== */


// const menuBtn = document.querySelector(".menu-btn");
// const nav = document.querySelector("nav");


// if(menuBtn){

//     menuBtn.addEventListener("click",()=>{

//         nav.classList.toggle("active");

//     });


// document.addEventListener("DOMContentLoaded", function(){

//     const menuBtn = document.getElementById("menuBtn");
//     const nav = document.querySelector("nav");


//     menuBtn.onclick = function(){
    

//         nav.classList.toggle("active");

//     };


// };


/* ==========================
   CLOSE MENU AFTER CLICK
========================== */


// const navLinks = document.querySelectorAll("nav a");


// navLinks.forEach(link=>{

//     link.addEventListener("click",()=>{

//         nav.classList.remove("active");

//     });

// });



/* ==========================
   HEADER SCROLL EFFECT
========================== */


// const header = document.querySelector("header");


// window.addEventListener("scroll",()=>{


//     if(window.scrollY > 80){

//         header.style.background =
//         "rgba(7,24,39,.95)";

//         header.style.boxShadow =
//         "0 10px 30px rgba(0,0,0,.15)";

//     }

//     else{

//         header.style.background =
//         "rgba(7,24,39,.82)";

//         header.style.boxShadow =
//         "none";

//     }


// });


/* ==========================
   FAQ ACCORDION
========================== */


// const faqItems = document.querySelectorAll(".faq-item");


// faqItems.forEach(item=>{


//     const question =
//     item.querySelector(".faq-question");


//     question.addEventListener("click",()=>{


//         faqItems.forEach(other=>{


//             if(other !== item){

//                 other.classList.remove("active");

//             }


//         });



//         item.classList.toggle("active");


//     });



// });



/* ==========================
   SMOOTH SCROLL
========================== */


// document.querySelectorAll('a[href^="#"]')
// .forEach(anchor=>{


//     anchor.addEventListener("click",function(e){


//         const target =
//         document.querySelector(
//         this.getAttribute("href")
//         );


//         if(target){


//             e.preventDefault();


//             target.scrollIntoView({

//                 behavior:"smooth"

//             });


//         }


//     });


// });



/* ==========================
   SCROLL REVEAL ANIMATION
========================== */


// const revealElements =
// document.querySelectorAll(
// "section, .service-card, .why-card, .project-card, .step, .stat-box"
// );



// const revealObserver =
// new IntersectionObserver((entries)=>{


//     entries.forEach(entry=>{


//         if(entry.isIntersecting){


//             entry.target.classList.add("show");


//         }


//     });


// },{

//     threshold:.15

// });



// revealElements.forEach(el=>{


//     el.classList.add("hidden");

//     revealObserver.observe(el);


// });



/* ==========================
   CURRENT YEAR FOOTER
========================== */


// const year =
// document.querySelector(".copyright");


// if(year){

//     const date =
//     new Date().getFullYear();


//     year.innerHTML =
//     © ${date} تمامی حقوق این وب‌سایت متعلق به VelNix می‌باشد.;

// }

document.addEventListener("DOMContentLoaded", function(){

    console.log("page loaded");


    // hamburger

    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");


    if(menuBtn){

        menuBtn.addEventListener("click", function(){

            console.log("menu clicked");

            nav.classList.toggle("active");
            // بستن منو بعد از کلیک روی لینک‌ها
const navLinks = document.querySelectorAll("#nav a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

        });

    }



    // FAQ

    const faqButtons = document.querySelectorAll(".faq-question");


    faqButtons.forEach(function(btn){

        btn.addEventListener("click", function(){

            console.log("faq clicked");

            btn.parentElement.classList.toggle("active");

        });

    });


});
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let current = 0;

            const speed = target / 80;

            const updateCounter = () => {

                if(current < target){

                    current += speed;

                    counter.innerText = Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target;

                }

            };

            updateCounter();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter => observer.observe(counter));