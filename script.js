
document.addEventListener("DOMContentLoaded", () => {

    // PAGE LOADER
    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hidden");
        }, 500);
    });

    // Also remove the loader if the page has already loaded
    setTimeout(() => {
        loader?.classList.add("hidden");
    }, 2500);


    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");
    const navLinks = document.querySelectorAll(".nav-link");

    menuToggle?.addEventListener("click", () => {
        nav?.classList.toggle("open");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            nav?.classList.remove("open");
        });
    });


    // THEME TOGGLE
    const themeToggle = document.getElementById("themeToggle");

    themeToggle?.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight ? "☀" : "☾";

        localStorage.setItem("viguoTheme", isLight ? "light" : "dark");
    });

    const savedTheme = localStorage.getItem("viguoTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        if (themeToggle) themeToggle.textContent = "☀";
    }


    // STICKY HEADER
    const header = document.getElementById("header");
    const backTop = document.getElementById("backTop");

    window.addEventListener("scroll", () => {
        header?.classList.toggle("scrolled", window.scrollY > 50);
        backTop?.classList.toggle("show", window.scrollY > 400);
    });

    backTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // ACTIVE NAVIGATION
    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => sectionObserver.observe(section));


    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // ANIMATED COUNTERS
    const counters = document.querySelectorAll(".counter");

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 1600;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min((currentTime - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(eased * target);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
            counterObserver.unobserve(counter);
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => counterObserver.observe(counter));


    // PORTFOLIO FILTERS
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filter = button.dataset.filter;

            portfolioCards.forEach(card => {
                const category = card.dataset.category;
                const shouldShow = filter === "all" || category === filter;

                card.classList.toggle("hide", !shouldShow);
            });
        });
    });


    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        question?.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");

            faqItems.forEach(otherItem => {
                otherItem.classList.remove("open");

                const otherAnswer = otherItem.querySelector(".faq-answer");
                if (otherAnswer) otherAnswer.style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add("open");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    // TESTIMONIAL SLIDER
    const testimonials = [
        {
            text: "A great digital experience starts with understanding what people need. That's the standard we aim to bring to every project.",
            name: "Viguo Team",
            role: "Our approach to every project",
            avatar: "V"
        },
        {
            text: "Good design is not just about appearance. It is about making things easier, clearer and more enjoyable for the people using them.",
            name: "Viguo Team",
            role: "Our design philosophy",
            avatar: "V"
        },
        {
            text: "We believe every business deserves a digital presence that communicates its value and creates room for growth.",
            name: "Viguo Team",
            role: "Our commitment to businesses",
            avatar: "V"
        }
    ];

    let currentTestimonial = 0;

    const testimonialText = document.getElementById("testimonialText");
    const testimonialName = document.getElementById("testimonialName");
    const testimonialRole = document.getElementById("testimonialRole");
    const testimonialAvatar = document.getElementById("testimonialAvatar");

    function showTestimonial(index) {
        const item = testimonials[index];

        if (testimonialText) testimonialText.textContent = item.text;
        if (testimonialName) testimonialName.textContent = item.name;
        if (testimonialRole) testimonialRole.textContent = item.role;
        if (testimonialAvatar) testimonialAvatar.textContent = item.avatar;
    }

    document.getElementById("nextTestimonial")?.addEventListener("click", () => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    });

    document.getElementById("prevTestimonial")?.addEventListener("click", () => {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
    });


    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    const contactMessage = document.getElementById("contactMessage");
    const charCount = document.getElementById("charCount");
    const formMessage = document.getElementById("formMessage");

    contactMessage?.addEventListener("input", () => {
        if (charCount) {
            charCount.textContent = contactMessage.value.length;
        }
    });

    contactForm?.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const service = document.getElementById("contactService").value;
        const message = contactMessage.value.trim();

        if (!name || !email || !service || !message) {
            formMessage.textContent = "Please complete all the fields.";
            return;
        }

        const enquiry = {
            name,
            email,
            service,
            message,
            date: new Date().toISOString()
        };

        const savedEnquiries = JSON.parse(
            localStorage.getItem("viguoEnquiries") || "[]"
        );

        savedEnquiries.push(enquiry);

        localStorage.setItem(
            "viguoEnquiries",
            JSON.stringify(savedEnquiries)
        );

        formMessage.textContent = "Your enquiry has been saved in this browser. Connect an email service to receive submissions.";

        contactForm.reset();

        if (charCount) charCount.textContent = "0";
    });


    // FOOTER YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
