        document.addEventListener('DOMContentLoaded', function() {
          
            // --- INITIALIZE LIBRARIES ---
            lucide.createIcons();
            gsap.registerPlugin(ScrollTrigger);

            // --- LOADING SCREEN ---
            const loadingScreen = document.getElementById('loading-screen');
            const progressBar = document.getElementById('progress-bar');
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 20;
                if (progress > 100) progress = 100;
                progressBar.style.width = progress + '%';
                if (progress === 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        loadingScreen.classList.add('hidden');
                        document.body.style.overflow = '';
                    }, 500);
                }
            }, 200);
        

// --- INTERACTIVE GRADIENT BACKGROUND --- //
(function() {
    let mouseX = 0.5, mouseY = 0.5;
    let scrollY = 0;

    // Handle mouse movement
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        updateGradient();
    });

    // Handle scroll movement
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollY = scrollTop / docHeight; // 0 to 1 range
        updateGradient();
    });

    function updateGradient() {
        const posX = 50 + (mouseX - 0.5) * 30;
        const posY = 50 + (mouseY - 0.5) * 30 + scrollY * 20; // adds parallax scroll depth
        document.body.style.backgroundPosition = `${posX}% ${posY}%`;
    }
})();



            // --- NAVIGATION BAR LOGIC ---
            const header = document.getElementById('header');
            const hamburger = document.getElementById('hamburger-menu');
            const mobileNav = document.getElementById('mobile-nav');
            const navLinks = document.querySelectorAll('.nav-links a');
            let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    // Remove this part to prevent hiding
    // if (window.scrollY > lastScrollY && window.scrollY > 200) {
    //     header.classList.add('hidden');
    // } else {
    //     header.classList.remove('hidden');
    // }
    lastScrollY = window.scrollY;
});

            
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('open');
                mobileNav.classList.toggle('open');
            });

            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (mobileNav.classList.contains('open')) {
                        hamburger.classList.remove('open');
                        mobileNav.classList.remove('open');
                    }
                });
            });

            // Active nav link highlighting on scroll
            const sections = document.querySelectorAll('section');
            const observerOptions = { root: null, rootMargin: "0px", threshold: 0.5 };

            const sectionObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        document.querySelectorAll('.nav-links a').forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                sectionObserver.observe(section);
            });


            // --- SMOOTH SCROLL (account for fixed header) ---
            const internalLinks = document.querySelectorAll('a[href^="#"]');
            function smoothScrollTo(hash) {
                const target = document.querySelector(hash);
                if (!target) return;
                const headerHeight = header.offsetHeight || 0;
                const targetY = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12; // small gap
                window.scrollTo({ top: targetY, behavior: 'smooth' });
            }

            internalLinks.forEach(a => {
                a.addEventListener('click', (e) => {
                    const href = a.getAttribute('href');
                    if (href && href.startsWith('#')) {
                        e.preventDefault();
                        if (mobileNav.classList.contains('open')) {
                            hamburger.classList.remove('open');
                            mobileNav.classList.remove('open');
                        }
                        smoothScrollTo(href);
                    }
                });
            });




            // --- GSAP SCROLL-TRIGGERED ANIMATIONS ---
            const revealElements = document.querySelectorAll('.reveal');
            revealElements.forEach(el => {
                gsap.fromTo(el,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        }
                    }
                );
            });
            
// Ensure service cards are visible before animations
document.querySelectorAll(".service-card").forEach(card => {
  card.style.opacity = "1";
  card.style.transform = "none";
  card.style.visibility = "visible";
});

gsap.fromTo(
  ".service-card",
  { opacity: 0, y: 50 },
  {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".services-grid",
      start: "top 85%",
      once: true, // only animate once to prevent flicker
    },
    onStart: () => {
      document.querySelectorAll(".service-card").forEach(card => {
        card.style.visibility = "visible";
      });
    }
  }
);



            // --- STATISTICS COUNTER ANIMATION ---
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target') || 0;
                const obj = { val: 0 };
                ScrollTrigger.create({
                    trigger: counter,
                    start: 'top 85%',
                    once: true,
                    onEnter: () => {
                        gsap.to(obj, {
                            duration: 2.2,
                            val: target,
                            ease: 'power1.out',
                            onUpdate: () => {
                                counter.innerText = Math.ceil(obj.val) + '+';
                            }
                        });
                    }
                });
            });

            // --- PORTFOLIO FILTERING ---
            const filterButtons = document.querySelectorAll('.filter-btn');
            const projectCards = document.querySelectorAll('.project-card');

            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    const filter = button.getAttribute('data-filter');
                    
                    projectCards.forEach(card => {
                        if (filter === 'all' || card.getAttribute('data-category') === filter) {
                            gsap.to(card, { opacity: 1, scale: 1, duration: 0.4 });
                            card.style.display = 'block';
                        } else {
                            gsap.to(card, { opacity: 0, scale: 0.8, duration: 0.4, onComplete: () => {
                                card.style.display = 'none';
                            }});
                        }
                    });
                });
            });


            // --- TESTIMONIAL SLIDER ---
const track = document.querySelector('.testimonial-track');
const slides = Array.from(track.children);

// Clone slides for infinite effect
slides.forEach(slide => {
  const clone = slide.cloneNode(true);
  track.appendChild(clone);
});

let speed = 1; // pixels per frame
let position = 0;

function animate() {
  position += speed;
  if (position >= track.scrollWidth / 2) { // reset after half scroll
    position = 0;
  }
  track.style.transform = `translateX(-${position}px)`;
  requestAnimationFrame(animate);
}

animate();

// Pause on hover
track.parentElement.addEventListener('mouseenter', () => speed = 0);
track.parentElement.addEventListener('mouseleave', () => speed = 1);


            // --- CONTACT FORM LOGIC ---
            const form = document.getElementById('contact-form');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const submitButton = form.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;

                // Simulate form submission
                setTimeout(() => {
                    submitButton.textContent = 'Message Sent! ✔';
                    submitButton.style.background = '#10b981';
                    setTimeout(() => {
                        submitButton.textContent = originalText;
                        submitButton.style.background = '';
                        submitButton.disabled = false;
                        form.reset();
                    }, 3000);
                }, 1500);
            });

            // --- GLOBAL INTERACTIONS ---
            const scrollProgressBarFill = document.querySelector('.scroll-progress-bar-fill');
            window.addEventListener('scroll', () => {
                const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrolled = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
                scrollProgressBarFill.style.width = `${scrolled}%`;
            });

            const backToTopButton = document.querySelector('.back-to-top');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 500) {
                    backToTopButton.classList.add('visible');
                } else {
                    backToTopButton.classList.remove('visible');
                }
         
            });
// === MOBILE TAP-TO-FLIP SUPPORT ===
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('click', () => {
    if (window.innerWidth <= 1024) { // for tablets & phones
      const inner = card.querySelector('.card-inner');
      if (!inner) return;
      inner.style.transform =
        inner.style.transform === 'rotateY(180deg)' ? 'rotateY(0deg)' : 'rotateY(180deg)';
    }
  });
});



       
        });

(function() {
  const track = document.querySelector('.tech-track');
  const slides = Array.from(track.children);
  const slideWidth = slides[0].offsetWidth + 24;
  const originalCount = slides.length;

  // Duplicate slides 3x for seamless infinite loop
  const cloneTimes = 3;
  for (let t = 0; t < cloneTimes; t++) {
    slides.forEach(slide => track.appendChild(slide.cloneNode(true)));
  }

  let x = 0;
  const speed = 1; // pixels per frame

  function animate() {
    x -= speed;

    // Infinite loop without jump
    const totalWidth = slideWidth * originalCount;
    if (x <= -totalWidth) x += totalWidth;

    track.style.transform = `translateX(${x}px)`;

    requestAnimationFrame(animate);
  }

  animate();

  // Hover pause
  track.parentElement.addEventListener('mouseenter', () => speed = 0);
  track.parentElement.addEventListener('mouseleave', () => speed = 0.5);
})();

