// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Play button functionality
document.querySelectorAll('.play-btn').forEach(button => {
    button.addEventListener('click', function() {
        const playlistTitle = this.closest('.playlist-info').querySelector('h3').textContent;
        alert(`Воспроизведение плейлиста: ${playlistTitle}`);
    });
});

// Play/pause functionality
const playPauseBtn = document.querySelector('.play-pause');
let isPlaying = false;

playPauseBtn.addEventListener('click', function() {
    isPlaying = !isPlaying;
    const icon = this.querySelector('i');
    
    if (isPlaying) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
        this.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.7)';
    } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
        this.style.boxShadow = 'var(--neon-glow)';
    }
});

// Newsletter form submission
const subscribeForm = document.querySelector('.subscribe-form');
subscribeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    alert(`Спасибо за подписку! На адрес ${email} будут приходить уведомления о новых релизах.`);
    this.reset();
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.9)';
        header.style.boxShadow = 'none';
    }
});