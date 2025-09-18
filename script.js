// Contact Form Simulation

const form = document.getElementById('contactForm');

const responseMsg = document.getElementById('responseMsg');

form.addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.getElementById('name').value.trim();

    const email = document.getElementById('email').value.trim();

    const message = document.getElementById('message').value.trim();

    if (name && email && message) {

        responseMsg.style.color = 'green';

        responseMsg.textContent = `Thank you, ${name}! Your message has been sent successfully.`;

        form.reset();

    } else {

        responseMsg.style.color = 'red';

        responseMsg.textContent = 'Please fill all fields!';

    }

});