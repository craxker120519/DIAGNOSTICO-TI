document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const technicalBtn = document.getElementById('technicalBtn');
    const informalBtn = document.getElementById('informalBtn');
    const technicalContents = document.querySelectorAll('.technical');
    const informalContents = document.querySelectorAll('.informal');
    
    // Cargar preferencia guardada o usar técnico por defecto
    const savedPreference = localStorage.getItem('languagePreference');
    
    // Función para mostrar contenido técnico
    function showTechnicalContent() {
        // Actualizar botones
        technicalBtn.classList.add('active');
        informalBtn.classList.remove('active');
        
        // Mostrar/ocultar contenidos
        technicalContents.forEach(content => {
            content.style.display = 'block';
        });
        
        informalContents.forEach(content => {
            content.style.display = 'none';
        });
        
        // Guardar preferencia
        localStorage.setItem('languagePreference', 'technical');
        
        // Anunciar cambio para accesibilidad
        announceLanguageChange('técnico');
    }
    
    // Función para mostrar contenido informal
    function showInformalContent() {
        // Actualizar botones
        informalBtn.classList.add('active');
        technicalBtn.classList.remove('active');
        
        // Mostrar/ocultar contenidos
        technicalContents.forEach(content => {
            content.style.display = 'none';
        });
        
        informalContents.forEach(content => {
            content.style.display = 'block';
        });
        
        // Guardar preferencia
        localStorage.setItem('languagePreference', 'informal');
        
        // Anunciar cambio para accesibilidad
        announceLanguageChange('informal');
    }
    
    // Función para anunciar cambio de idioma (accesibilidad)
    function announceLanguageChange(language) {
        // Crear elemento para anuncio de lectores de pantalla
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.classList.add('sr-only');
        announcement.textContent = `Contenido cambiado a lenguaje ${language}`;
        document.body.appendChild(announcement);
        
        // Remover después de un tiempo
        setTimeout(() => {
            if (announcement.parentNode) {
                document.body.removeChild(announcement);
            }
        }, 1000);
    }
    
    // Configurar botones
    technicalBtn.addEventListener('click', showTechnicalContent);
    informalBtn.addEventListener('click', showInformalContent);
    
    // Configurar accesibilidad de botones
    technicalBtn.setAttribute('aria-label', 'Ver contenido en lenguaje técnico para expertos en redes');
    informalBtn.setAttribute('aria-label', 'Ver contenido en lenguaje informal para principiantes');
    
    // Soporte para teclado
    technicalBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showTechnicalContent();
        }
    });
    
    informalBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showInformalContent();
        }
    });
    
    // Aplicar preferencia guardada o defecto
    if (savedPreference === 'informal') {
        showInformalContent();
    } else {
        showTechnicalContent();
    }
    
    // Configurar botones de copiar código
    setupCopyButtons();
    
    // Mejorar bloques de código
    enhanceCodeBlocks();
    
    // Smooth scroll para enlaces internos
    setupSmoothScroll();
    
    // Configurar observador para secciones activas
    setupSectionObserver();
});

// Configurar botones de copiar código
function setupCopyButtons() {
    // Crear botones para cada bloque de código
    document.querySelectorAll('.code-block').forEach(block => {
        // Crear botón
        const copyButton = document.createElement('button');
        copyButton.classList.add('copy-code-btn');
        copyButton.innerHTML = '📋 Copiar';
        copyButton.setAttribute('aria-label', 'Copiar código al portapapeles');
        copyButton.setAttribute('title', 'Haz clic para copiar el código');
        
        // Añadir evento
        copyButton.addEventListener('click', async () => {
            const codeText = block.textContent.replace('📋 Copiar', '').trim();
            
            try {
                await navigator.clipboard.writeText(codeText);
                
                // Feedback visual
                copyButton.innerHTML = '✅ Copiado!';
                copyButton.style.background = '#27ae60';
                
                // Restaurar después de 2 segundos
                setTimeout(() => {
                    copyButton.innerHTML = '📋 Copiar';
                    copyButton.style.background = '';
                }, 2000);
            } catch (err) {
                console.error('Error al copiar: ', err);
                
                // Feedback de error
                copyButton.innerHTML = '❌ Error';
                copyButton.style.background = '#e74c3c';
                
                // Restaurar después de 2 segundos
                setTimeout(() => {
                    copyButton.innerHTML = '📋 Copiar';
                    copyButton.style.background = '';
                }, 2000);
            }
        });
        
        // Añadir al bloque
        block.appendChild(copyButton);
    });
}

// Mejorar bloques de código con resaltado básico
function enhanceCodeBlocks() {
    document.querySelectorAll('.code-block').forEach(block => {
        const originalText = block.textContent.replace('📋 Copiar', '').trim();
        
        // Resaltado básico de sintaxis
        let highlightedText = originalText
            .replace(/\/\/(.*)/g, '<span class="code-comment">//$1</span>')
            .replace(/\b(config|interface|router|end|show|ping|debug|ip|ospf|network|area)\b/g, 
                '<span class="code-command">$&</span>')
            .replace(/\b(OK|PROBLEMA|ERROR|FALTA|BLK|FWD)\b/g, 
                '<span class="code-error">$&</span>')
            .replace(/\b(\d+\.\d+\.\d+\.\d+)\b/g, 
                '<span style="color:#ce9178">$&</span>')
            .replace(/\n/g, '<br>')
            .replace(/ /g, '&nbsp;');
        
        // Actualizar contenido
        const codeElement = document.createElement('code');
        codeElement.innerHTML = highlightedText;
        
        // Limpiar y reemplazar contenido
        const buttons = block.querySelectorAll('.copy-code-btn');
        buttons.forEach(btn => btn.remove());
        
        block.innerHTML = '';
        block.appendChild(codeElement);
        
        // Reagregar botón de copiar
        const copyButton = document.createElement('button');
        copyButton.classList.add('copy-code-btn');
        copyButton.innerHTML = '📋 Copiar';
        copyButton.setAttribute('aria-label', 'Copiar código al portapapeles');
        block.appendChild(copyButton);
        
        // Reasignar evento al botón
        copyButton.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(originalText);
                copyButton.innerHTML = '✅ Copiado!';
                copyButton.style.background = '#27ae60';
                
                setTimeout(() => {
                    copyButton.innerHTML = '📋 Copiar';
                    copyButton.style.background = '';
                }, 2000);
            } catch (err) {
                copyButton.innerHTML = '❌ Error';
                copyButton.style.background = '#e74c3c';
                
                setTimeout(() => {
                    copyButton.innerHTML = '📋 Copiar';
                    copyButton.style.background = '';
                }, 2000);
            }
        });
    });
}

// Configurar smooth scroll para enlaces internos
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Actualizar URL sin recargar
                history.pushState(null, null, targetId);
            }
        });
    });
}

// Configurar observador para secciones activas (para futuro menú de navegación)
function setupSectionObserver() {
    // Esta función puede ser extendida para agregar un menú de navegación
    // que resalte la sección actual
    
    const sections = document.querySelectorAll('.content-section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Aquí puedes agregar lógica para resaltar enlaces de navegación
                // Por ejemplo: entry.target.id sería el id de la sección visible
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Agregar funcionalidad para imprimir
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + P para imprimir
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        
        // Guardar estado actual
        const currentLanguage = localStorage.getItem('languagePreference') || 'technical';
        
        // Mostrar ambos idiomas para imprimir
        document.querySelectorAll('.technical, .informal').forEach(content => {
            content.style.display = 'block';
        });
        
        // Esperar un momento antes de imprimir
        setTimeout(() => {
            window.print();
            
            // Restaurar estado después de imprimir
            setTimeout(() => {
                if (currentLanguage === 'informal') {
                    document.querySelectorAll('.technical').forEach(content => {
                        content.style.display = 'none';
                    });
                    document.querySelectorAll('.informal').forEach(content => {
                        content.style.display = 'block';
                    });
                } else {
                    document.querySelectorAll('.technical').forEach(content => {
                        content.style.display = 'block';
                    });
                    document.querySelectorAll('.informal').forEach(content => {
                        content.style.display = 'none';
                    });
                }
            }, 100);
        }, 100);
    }
});

// Agregar soporte para modo oscuro del sistema
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Ajustes para modo oscuro
    document.documentElement.style.setProperty('--color-light', '#2c3e50');
    document.documentElement.style.setProperty('--color-dark', '#ecf0f1');
    document.body.style.backgroundColor = '#1a2530';
}

// Escuchar cambios en el modo de color del sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    if (event.matches) {
        // Modo oscuro activado
        document.documentElement.style.setProperty('--color-light', '#2c3e50');
        document.documentElement.style.setProperty('--color-dark', '#ecf0f1');
        document.body.style.backgroundColor = '#1a2530';
    } else {
        // Modo claro activado
        document.documentElement.style.setProperty('--color-light', '#ecf0f1');
        document.documentElement.style.setProperty('--color-dark', '#1a1a1a');
        document.body.style.backgroundColor = '#f8f9fa';
    }
});