const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', eventobject => {
    mx = eventobject.clientX; my = eventobject.clientY;
    cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
});

function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
    requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('mouseenter', () => {
        ring.style.width = '56px'; ring.style.height = '56px';
        ring.style.borderColor = 'var(--accent2)';
    });
    element.addEventListener('mouseleave', () => {
        ring.style.width = '36px'; ring.style.height = '36px';
        ring.style.borderColor = 'var(--accent)';
    });
});

window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach(eventobject => {
        if (eventobject.isIntersecting) {
            eventobject.target.classList.add('visible');
            io.unobserve(eventobject.target);
        }
    });
}, { threshold: 0.1 });

reveals.forEach(element => io.observe(element));

document.querySelector('.form-submit').addEventListener('click', function () {
    this.textContent = 'Message Sent!';
    this.style.background = '#47d4ff';
    setTimeout(() => {
        this.textContent = 'Send Message ';
        this.style.background = 'var(--accent)';
    }, 2500);
});

// Mobile menu toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}
