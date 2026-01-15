// Portfolio interactivity
document.addEventListener('DOMContentLoaded', function() {
    console.log('Physics Research Portfolio loaded');
    
    // Add smooth scrolling for navigation links
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Highlight active link
                links.forEach(l => l.parentElement.style.borderBottom = 'none');
                this.parentElement.style.borderBottom = '3px solid #93c5fd';
            }
        });
    });
    
    // Highlight current section on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        links.forEach(link => {
            link.parentElement.style.borderBottom = '';
            if (link.getAttribute('href').slice(1) === current) {
                link.parentElement.style.borderBottom = '3px solid #93c5fd';
            }
        });
    });
});