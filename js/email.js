// Formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const spinner = document.getElementById('spinner');
    const formMessage = document.getElementById('formMessage');
    const submitText = submitBtn.querySelector('span');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Mostrar spinner y cambiar texto del botón
            submitText.textContent = 'Enviando mensaje...';
            spinner.style.display = 'block';
            submitBtn.disabled = true;
            
            // Simular envío del formulario
            setTimeout(function() {
                // Ocultar spinner y cambiar texto del botón
                spinner.style.display = 'none';
                submitText.textContent = 'Mensaje Enviado';
                
                // Mostrar mensaje de éxito
                formMessage.textContent = 'Mensaje recibido, nos comunicaremos en la brevedad';
                formMessage.classList.remove('error');
                formMessage.classList.add('success');
                formMessage.style.display = 'block';
                
                // Restablecer formulario después de 3 segundos
                setTimeout(function() {
                    contactForm.reset();
                    submitText.textContent = 'Enviar Mensaje';
                    submitBtn.disabled = false;
                    formMessage.style.display = 'none';
                }, 3000);
            }, 3000); // Simular 3 segundos de envío
        });
    }
    
    // Validación simple en tiempo real
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#ddd';
            }
        });
    });
});