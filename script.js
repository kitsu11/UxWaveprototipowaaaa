/* ========================================
   UXWAVE - JAVASCRIPT
   ======================================== */

// ========================================
// MENÚ HAMBURGUESA
// ========================================

const hamburger = document.getElementById('hamburger');
const navbarMenu = document.querySelector('.navbar-menu');

if (hamburger && navbarMenu) {
    hamburger.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarMenu.classList.remove('active');
        });
    });
}

// ========================================
// FILTRO DE ARTÍCULOS
// ========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const articleCards = document.querySelectorAll('.article-full-card');

if (filterButtons && articleCards) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Agregar clase active al botón clickeado
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filtrar artículos
            articleCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 0);
                } else {
                    const cardCategory = card.getAttribute('data-category');
                    if (cardCategory === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                        }, 0);
                    } else {
                        card.style.opacity = '0';
                        card.style.transitionDuration = '0.3s';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
}

// ========================================
// FORMULARIO DE PUBLICACIÓN
// ========================================

const publishForm = document.getElementById('publishForm');

if (publishForm) {
    publishForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Obtener valores del formulario
        const titulo = document.getElementById('titulo').value;
        const categoria = document.getElementById('categoria').value;
        const autor = document.getElementById('autor').value;
        const portada = document.getElementById('portada').value;
        const descripcion = document.getElementById('descripcion').value;
        const contenido = document.getElementById('contenido').value;

        // Validar datos
        if (!titulo || !categoria || !autor || !portada || !descripcion || !contenido) {
            showNotification('Por favor completa todos los campos', 'error');
            return;
        }

        // Simular envío del formulario
        const submitButton = publishForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;

        // Simular envío con delay
        setTimeout(() => {
            // Guardar datos en localStorage (simulación de envío)
            const articles = JSON.parse(localStorage.getItem('articles') || '[]');
            articles.push({
                titulo,
                categoria,
                autor,
                portada,
                descripcion,
                contenido,
                fecha: new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })
            });
            localStorage.setItem('articles', JSON.stringify(articles));

            showNotification('¡Artículo enviado exitosamente!', 'success');
            publishForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1500);
    });
}

// ========================================
// FORMULARIO DE NEWSLETTER
// ========================================

const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = newsletterForm.querySelector('input[type="email"]').value;

        if (!email) {
            showNotification('Por favor ingresa un email válido', 'error');
            return;
        }

        const submitButton = newsletterForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Subscribiendo...';
        submitButton.disabled = true;

        setTimeout(() => {
            // Guardar email en localStorage
            const newsletters = JSON.parse(localStorage.getItem('newsletters') || '[]');
            if (!newsletters.includes(email)) {
                newsletters.push(email);
                localStorage.setItem('newsletters', JSON.stringify(newsletters));
            }

            showNotification('¡Gracias por suscribirse!', 'success');
            newsletterForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1500);
    });
}

// ========================================
// FUNCIÓN DE NOTIFICACIONES
// ========================================

function showNotification(message, type = 'success') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#2d5a3d' : '#8B2a2a'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 2000;
        animation: slideIn 0.3s ease;
        border-left: 4px solid ${type === 'success' ? '#4CAF50' : '#f44336'};
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Remover notificación después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ========================================
// ANIMACIONES DE SCROLL
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos cards
const elementsToObserve = document.querySelectorAll(
    '.article-card, .trend-item, .trend-card, .article-full-card, .team-member'
);

elementsToObserve.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ========================================
// BOTONES CTA
// ========================================

const ctaButtons = document.querySelectorAll('.cta-button');

ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Crear efecto ripple
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        button.style.position = 'relative';
        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

        // Manejar clics específicos
        const text = button.textContent;
        if (text.includes('Explorar')) {
            setTimeout(() => {
                document.getElementById('articulos').scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } else if (text.includes('Leer edición')) {
            showNotification('La revista completa estará disponible pronto', 'success');
        } else if (text.includes('Enviar')) {
            // El formulario maneja su propio submit
        } else if (text.includes('Suscribirse')) {
            // El formulario de newsletter maneja su propio submit
        }
    });
});

// ========================================
// AGREGAR ESTILOS DE ANIMACIÓN AL DOCUMENTO
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;

document.head.appendChild(style);

// ========================================
// NAVEGACIÓN SUAVE
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// VALIDACIÓN DE FORMULARIOS EN TIEMPO REAL
// ========================================

const inputs = document.querySelectorAll('input[type="email"]');

inputs.forEach(input => {
    input.addEventListener('input', (e) => {
        const email = e.target.value;
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (isValid || email === '') {
            input.style.borderColor = 'rgba(193, 114, 132, 0.2)';
        } else {
            input.style.borderColor = '#f44336';
        }
    });
});

// ========================================
// DETECT DARK MODE (OPCIONAL)
// ========================================

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // El sitio ya está diseñado para modo oscuro
    document.body.classList.add('dark-mode');
}

// Escuchar cambios en preferencia de color
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (e.matches) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
});

// ========================================
// INICIALIZACIÓN
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('UXWAVE - Plataforma editorial de UX/UI iniciada');

    // Cargar artículos guardados desde localStorage (si existen)
    const savedArticles = localStorage.getItem('articles');
    if (savedArticles) {
        console.log('Artículos guardados detectados:', JSON.parse(savedArticles).length);
    }
});

// ========================================
// PERFORMANCE: Lazy loading de imágenes
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const image = entry.target;
                image.style.opacity = '1';
                imageObserver.unobserve(image);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        imageObserver.observe(img);
    });
}
