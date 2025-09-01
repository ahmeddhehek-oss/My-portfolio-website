const hamburger = document.querySelector('.hamburger');
const navlinks = document.querySelector('.nav-links');

hamburger.addEventListener('click',() => {
navlinks.classlist.toggle('active');
});

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {e.preventDefault
        const sectionId = this.getAttribute('href');
        document.querySelector(sectionId).scrollIntoView({ behavior:'smooth'});
        navlinks.classList.remove('active');
    })
})

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById(email).value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
        alert('please enter a valid email address.');
        return;
    }

    alert('message sent!');
    this.reset();
});