
/* ================= DARK / LIGHT THEME ================= */

const themeBtn = document.getElementById("themeBtn");

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML = "<i class='fa-solid fa-sun'></i>";

}else{

    themeBtn.innerHTML = "<i class='fa-solid fa-moon'></i>";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark =
    document.body.classList.contains("dark");

    themeBtn.innerHTML =
    isDark ? "<i class='fa-solid fa-sun'></i>" : "<i class='fa-solid fa-moon'></i>";

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

});


/* ================= RANDOM QUOTE ================= */

const quotes = [

"যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে।",

"চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির।",

"আগুনকে যে ভয় পায়, সে আগুনকে ব্যবহার করতে পারে না।",

"ভালোবাসা কথাটা বিবাহ কথার চেয়ে আরও বেশি জ্যান্ত।",

"মরিতে চাহি না আমি সুন্দর ভুবনে, মানবের মাঝে আমি বাঁচিবারে চাই।",

"কাঁটা হেরি ক্ষান্ত কেন কমল তুলিতে, দুঃখ বিনা সুখ লাভ হয় কি মহীতে?",

"সাত কোটি সন্তানেরে, হে মুগ্ধ জননী, রেখেছ বাঙালি করে, মানুষ কর নি।",

"সংসারে সাধু-অসাধুর মধ্যে প্রভেদ এই যে, সাধুরা কপট হতে ভুলে যায়।",

"আমাদের শিক্ষা যেন মুখস্থ-বিদ্যার বোঝা না হয়, জীবনের সঙ্গে যেন তার যোগ থাকে।",

"তুমি যদি ফুল না হও, আমি হব ভ্রমর।"

];

const quoteElement =
document.querySelector(".quote");

if(quoteElement){

    const randomQuote =
    quotes[Math.floor(
        Math.random() * quotes.length
    )];

    quoteElement.textContent =
    randomQuote;

}


/* ================= BACK TO TOP ================= */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display =
        "block";

    }else{

        topBtn.style.display =
        "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ================= ACTIVE NAV LINK ================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if(
            scrollY >= sectionTop
            &&
            scrollY <
            sectionTop + sectionHeight
        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("current");

        if(
            link.getAttribute("href")
            ===
            `#${current}`
        ){

            link.classList.add("current");

        }

    });

});

