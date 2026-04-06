document.addEventListener('DOMContentLoaded', () => {
    // Scroll animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Form logic for RSVP
    const rsvpForm = document.getElementById('rsvpForm');
    const acompananteSelect = document.getElementById('acompanante');
    const nombreAcompananteGroup = document.getElementById('nombreAcompananteGroup');
    const nombreAcompananteInput = document.getElementById('nombreAcompanante');

    // Show/hide name of companion based on selection
    acompananteSelect.addEventListener('change', () => {
        if (acompananteSelect.value === 'Con 1 acompañante') {
            nombreAcompananteGroup.style.display = 'block';
            nombreAcompananteInput.setAttribute('required', 'true');
        } else {
            nombreAcompananteGroup.style.display = 'none';
            nombreAcompananteInput.removeAttribute('required');
        }
    });

    // WhatsApp RSVP redirection
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const acompanante = acompananteSelect.value;
        const nombreAcompanante = nombreAcompananteInput.value;
        
        let mensaje = `¡Hola Sara y Seba! 💍
Confirmo mi asistencia para su boda.
Nombre: ${nombre}
Asistencia: ${acompanante}`;

        if (acompanante === 'Con 1 acompañante' && nombreAcompanante) {
            mensaje += `
Nombre del acompañante: ${nombreAcompanante}`;
        }

        mensaje += `\n¡Tengo muchas ganas de brindar con ustedes! 🥂`;

        const encodedMessage = encodeURIComponent(mensaje);
        const phoneNumber = '595981123456'; // Generic Paraguayan number for demo
        
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
    });

    // Smooth scroll for internal links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 50,
                behavior: 'smooth'
            });
        });
    });
});
