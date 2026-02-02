/*Hamburger Menu-Sidebar*/
function openSidebar() {
    document.getElementById("sidebar").style.width = "250px";
  }
  
  function closeSidebar() {
    document.getElementById("sidebar").style.width = "0";
  }

document.addEventListener("DOMContentLoaded", function () {
    const video = document.querySelector(".hero-video video");
    if (video) {
        video.playbackRate = 0.4;
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const sliderTrack = document.querySelector(".slider-track");
    const cards = document.querySelectorAll(".card");
    let currentIndex = 0;

    function slide() {
        currentIndex++;
        if (currentIndex >= cards.length) {
            currentIndex = 0;
        }
        const offset = currentIndex * cards[0].offsetWidth;
        sliderTrack.style.transform = `translateX(-${offset}px)`;
    }

    setInterval(slide, 3000); 
});

document.addEventListener("DOMContentLoaded", function () {
    const slideInElements = document.querySelectorAll(".slide-in");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("visible"); 
                }, index * 200); 
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 
    });

    slideInElements.forEach(element => {
        observer.observe(element);
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            navbar.classList.add("scrolled"); 
        } else {
            navbar.classList.remove("scrolled"); 
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".count");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute("data-target");
                    const current = +counter.innerText;
                    const increment = target / 100; 

                    if (current < target) {
                        counter.innerText = Math.ceil(current + increment);
                        setTimeout(updateCount, 30); 
                    } else {
                        counter.innerText = target; 
                    }
                };

                updateCount();
                observer.unobserve(counter); 
            }
        });
    }, {
        threshold: 0.5 
    });

    counters.forEach(counter => {
        observer.observe(counter); 
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        const toggle = item.querySelector(".faq-toggle");

        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");

    
            faqItems.forEach(i => {
                i.classList.remove("open");
                i.querySelector(".faq-toggle").textContent = "+";
            });

    
            if (!isOpen) {
                item.classList.add("open");
                toggle.textContent = "–";
            } else {
                item.classList.remove("open");
                toggle.textContent = "+";
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const monthlyBtn = document.getElementById("monthly-btn");
    const yearlyBtn = document.getElementById("yearly-btn");
    const monthlyPlans = document.getElementById("monthly-plans");
    const yearlyPlans = document.getElementById("yearly-plans");

    monthlyBtn.addEventListener("click", () => {
        monthlyPlans.classList.remove("hidden");
        yearlyPlans.classList.add("hidden");
        monthlyBtn.classList.add("active");
        yearlyBtn.classList.remove("active");
    });

    yearlyBtn.addEventListener("click", () => {
        yearlyPlans.classList.remove("hidden");
        monthlyPlans.classList.add("hidden");
        yearlyBtn.classList.add("active");
        monthlyBtn.classList.remove("active");
    });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;

    if (!firstName || !lastName) {
        alert("Please enter your first and last name.");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (phone && !phoneRegex.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    if (!message) {
        alert("Please enter your message.");
        return;
    }

    alert("Your message has been sent successfully!");
    document.getElementById("contactForm").reset();
});










