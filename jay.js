gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const loader = document.querySelector(".loader");
const loaderLine = document.querySelector(".loader-line");
const loaderPercent = document.querySelector(".loader-percent");

let progress = 0;

const loading = setInterval(() => {
    progress++;

    loaderLine.style.width = progress + "%";
    loaderPercent.textContent = progress + "%";

    if(progress >= 100){
        clearInterval(loading);

        setTimeout(() => {
            loader.classList.add("slide-up");
        }, 300);
    }
}, 25);

const Dot = document.querySelector(".cursor-dot"), ring = document.querySelector(".cursor-ring");
// console.dir(Dot);
window.addEventListener("mousemove", (e) => {
    gsap.to(Dot,{x:e.clientX,y:e.clientY,duration:.08});
    gsap.to(ring,{x:e.clientX,y:e.clientY,duration:.25,ease:"power2.out"});
});

const sections=document.querySelectorAll("main section[id]");
const navLinks=document.querySelectorAll(".nav-link");

sections.forEach(section=>{
  ScrollTrigger.create({
    trigger:section,start:"top center",end:"bottom center",
    onEnter:()=>setActive(section.id),onEnterBack:()=>setActive(section.id)
  });
});

function setActive(id){
  navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+id));
}


navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      gsap.to(window, {
        duration: 1.0,
        scrollTo: {
          y: target,
        },
        ease: "power4.Out"
      });
    }
  });
});

document.querySelectorAll('a[href^="#"]').forEach( a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      gsap.to(window, {
        duration: 1.0,
        scrollTo: {
          y: target,
        },
        ease: "power4.out"
      });
    }
  });
});

document.querySelectorAll(".reveal").forEach(el=>{
  gsap.to(el,{
    opacity:1,y:0,duration:1,ease:"power3.out",
    scrollTrigger:{trigger:el,start:"top 86%",toggleActions:"play none none reverse"}
  });
});


document.querySelectorAll(".mouse").forEach(el => {
  el.addEventListener("mouseenter", () => {
    ring.classList.add("hover");
  });
  el.addEventListener("mouseleave", () => {
    ring.classList.remove("hover");
  });
});


// Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch("http://localhost:5000/send-message", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        if (response.ok) {
            alert("Message sent successfully!");

            contactForm.reset();
        } else {
            alert("Something went wrong!");
        }

    } catch (error) {
        console.error(error);
        alert("Could not connect to the server.");
    }
});

// Disable custom cursor on touch devices
if (window.matchMedia("(pointer: coarse)").matches) {
    if (Dot) Dot.style.display = "none";
    if (ring) ring.style.display = "none";
}

// Close mobile navigation after clicking a section link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        const nav = document.querySelector(".nav-links");

        if (nav) {
            nav.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        }
    });
});

// Refresh ScrollTrigger after resizing
window.addEventListener("resize", () => {
    ScrollTrigger.refresh();
});

// Refresh layout after images load
document.querySelectorAll("img").forEach(img => {
    if (img.complete) return;

    img.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    img.addEventListener("error", () => {
        ScrollTrigger.refresh();
    });
});

// navbar

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a navigation link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});
