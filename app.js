// Definición de componentes de página (Vistas)
const Home = {
    template: `
        <div class="page-home">
            <section class="hero">
                <div class="container hero-content">
                    <h1><span class="text-white">Excelencia Médica en</span><br><span class="highlight">Hemodiálisis</span></h1>
                    <p>Brindamos servicios nefrológicos, tratamientos de hemodiálisis y soporte médico integral diseñados específicamente para potenciar la calidad de vida de nuestros pacientes. Su tranquilidad médica es nuestra prioridad.</p>
                    <div class="hero-buttons">
                        <router-link to="/servicios" class="btn btn-primary">Nuestros Servicios</router-link>
                        <router-link to="/contacto" class="btn btn-outline">Contáctanos</router-link>
                    </div>
                </div>
                <div class="hero-overlay"></div>
            </section>
            
            <section class="solutions container section-padding">
                <h2 class="section-title text-center">Soluciones Integrales</h2>
                <div class="grid-3">
                    <div class="card">
                        <div class="card-icon"><i class="fa-solid fa-heart-pulse"></i></div>
                        <h3>Hemodiálisis Presencial</h3>
                        <p>Tratamientos con máquinas de última tecnología y agua ultrapura, bajo estricta supervisión médica.</p>
                    </div>
                    <div class="card">
                        <div class="card-icon"><i class="fa-solid fa-user-doctor"></i></div>
                        <h3>Evaluación Nefrológica</h3>
                        <p>Prevención, diagnóstico y tratamiento de enfermedades del riñón por médicos especialistas calificados.</p>
                    </div>
                    <div class="card">
                        <div class="card-icon"><i class="fa-solid fa-vial-circle-check"></i></div>
                        <h3>Atención Multidisciplinaria</h3>
                        <p>Acompañamiento psicológico y asesoría nutricional adaptada a pacientes renales.</p>
                    </div>
                </div>
            </section>

             <section class="banner-cta">
                <div class="container text-center">
                    <h2>¿Listo para mejorar tu calidad de vida?</h2>
                    <p>Agenda una cita de evaluación hoy mismo y conoce nuestras renovadas instalaciones.</p>
                    <router-link to="/contacto" class="btn btn-primary btn-large mt-4">Programar Cita Médica</router-link>
                </div>
            </section>
        </div>
    `
};

const Servicios = {
    template: `
        <div class="page-header">
            <div class="container">
                <h1>Servicios Médicos</h1>
            </div>
        </div>
        <div class="page-content container section-padding">
            <div class="grid-2">
                <div>
                    <h2>Hemodiálisis de Alta Eficiencia</h2>
                    <p>Contamos con máquinas Fresenius de última generación que garantizan un tratamiento seguro y eficiente. Nuestro protocolo incluye monitoreo constante.</p>
                    <ul class="feature-list">
                        <li><i class="fa-solid fa-check text-primary"></i> Filtros de un solo uso</li>
                        <li><i class="fa-solid fa-check text-primary"></i> Planta de tratamiento de agua por ósmosis inversa</li>
                        <li><i class="fa-solid fa-check text-primary"></i> Sillones ergonómicos motorizados</li>
                        <li><i class="fa-solid fa-check text-primary"></i> Ambiente climatizado y TV personalizada</li>
                    </ul>
                </div>
                <div class="image-box">
                    <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Equipamiento médico" class="rounded shadow w-100">
                </div>
            </div>
        </div>
    `
};

const Instalaciones = {
    template: `
        <div class="page-header">
            <div class="container">
                <h1>Nuestras Instalaciones</h1>
            </div>
        </div>
        <div class="page-content container section-padding">
            <p class="text-center lead">Descubre los ambientes diseñados pensando en tu bienestar y comodidad durante el tratamiento.</p>
            <div class="grid-3 mt-4">
                <div class="gallery-item">
                    <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Sala de espera" class="rounded shadow w-100">
                    <h4 class="mt-2 text-center">Sala de Recepción</h4>
                </div>
                <div class="gallery-item">
                    <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Consultorios" class="rounded shadow w-100">
                    <h4 class="mt-2 text-center">Consultorios Especializados</h4>
                </div>
                <div class="gallery-item">
                    <img src="https://images.unsplash.com/photo-1538108149393-cebb47acddb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Sala de hemodiálisis" class="rounded shadow w-100">
                    <h4 class="mt-2 text-center">Salas de Tratamiento</h4>
                </div>
            </div>
        </div>
    `
};

const Equipo = {
    template: `
        <div class="page-header">
            <div class="container">
                <h1>Nuestro Equipo</h1>
            </div>
        </div>
        <div class="page-content container section-padding">
            <div class="grid-3">
                <div class="team-card card text-center">
                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Médico Jefe" class="team-img">
                    <h3>Dr. Roberto Sánchez</h3>
                    <p class="text-primary">Nefrólogo Principal</p>
                    <p>Más de 15 años de experiencia en tratamientos de reemplazo renal.</p>
                </div>
                <div class="team-card card text-center">
                    <img src="https://images.unsplash.com/photo-1594824432258-f7a14ec8c775?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Enfermera Jefe" class="team-img">
                    <h3>Lic. María Castillo</h3>
                    <p class="text-primary">Jefa de Enfermería</p>
                    <p>Especialista en atención a pacientes nefrológicos y accesos vasculares.</p>
                </div>
                <div class="team-card card text-center">
                    <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Nutricionista" class="team-img">
                    <h3>Lic. Carlos Vega</h3>
                    <p class="text-primary">Nutricionista Renal</p>
                    <p>Responsable de crear planes alimenticios para optimizar el tratamiento.</p>
                </div>
            </div>
        </div>
    `
};

const Ubicacion = {
    template: `
        <div class="page-header">
            <div class="container">
                <h1>Ubicación y Contacto</h1>
            </div>
        </div>
        <div class="page-content container section-padding">
            <div class="grid-2">
                <div class="contact-info">
                    <h2>Encuéntranos</h2>
                    <p class="mb-4">Estamos ubicados en una zona céntrica y de fácil acceso para la comodidad de nuestros pacientes y sus familiares.</p>
                    
                    <div class="info-block">
                        <i class="fa-solid fa-location-dot text-primary icon-large"></i>
                        <div>
                            <h4>Dirección</h4>
                            <p>Av. Principal 123, Distrito de Castilla<br>Referencia: A dos cuadras de la plaza central.</p>
                        </div>
                    </div>
                    
                    <div class="info-block">
                        <i class="fa-solid fa-clock text-primary icon-large"></i>
                        <div>
                            <h4>Horario de Atención</h4>
                            <p>Lunes a Sábado: 6:00 AM - 10:00 PM<br>Emergencias las 24 horas.</p>
                        </div>
                    </div>
                    
                    <div class="info-block">
                        <i class="fa-solid fa-phone text-primary icon-large"></i>
                        <div>
                            <h4>Teléfonos</h4>
                            <p>Central: (073) 123-456<br>Móvil/WhatsApp: +51 987 654 321</p>
                        </div>
                    </div>
                </div>
                <div class="contact-form-container card bg-light">
                    <h3>Envíanos un mensaje</h3>
                    <form @submit.prevent="submitForm">
                        <div class="form-group">
                            <label>Nombre Completo</label>
                            <input type="text" class="form-control" placeholder="Ej: Juan Pérez" required>
                        </div>
                        <div class="form-group">
                            <label>Teléfono / Celular</label>
                            <input type="tel" class="form-control" placeholder="Ej: 987 654 321" required>
                        </div>
                        <div class="form-group">
                            <label>Mensaje o Consulta</label>
                            <textarea class="form-control" rows="4" placeholder="¿En qué podemos ayudarle?" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary w-100">Enviar Consulta</button>
                    </form>
                </div>
            </div>
        </div>
    `,
    methods: {
        submitForm() {
            alert('Mensaje enviado correctamente. Nos comunicaremos con usted a la brevedad.');
        }
    }
};

const Noticias = {
    template: `
        <div class="page-header">
            <div class="container">
                <h1>Noticias y Novedades</h1>
            </div>
        </div>
        <div class="page-content container section-padding">
            <div class="grid-2">
                <div class="news-card card">
                    <div class="news-date">15 de Marzo, 2026</div>
                    <h3>Renovación de Maquinaria</h3>
                    <p>Recientemente hemos adquirido 10 nuevas máquinas de hemodiálisis de última generación para asegurar la mejor calidad de tratamiento.</p>
                    <a href="#" class="text-primary fw-bold">Leer más <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div class="news-card card">
                    <div class="news-date">28 de Febrero, 2026</div>
                    <h3>Campaña de Prevención Renal</h3>
                    <p>Únete a nuestra campaña gratuita de despistaje de enfermedades renales críticas. Cupos limitados para el mes de abril.</p>
                    <a href="#" class="text-primary fw-bold">Leer más <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    `
};

// Configuración de Rutas
const routes = [
    { path: '/', component: Home },
    { path: '/servicios', component: Servicios },
    { path: '/instalaciones', component: Instalaciones },
    { path: '/equipo', component: Equipo },
    { path: '/ubicacion', component: Ubicacion },
    { path: '/contacto', component: Ubicacion },
    { path: '/noticias', component: Noticias }
];

// Instancia del Router
const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
});

// Inicialización de la App Vue
const app = Vue.createApp({
    data() {
        return {
            isMobileMenuOpen: false
        }
    },
    methods: {
        toggleMenu() {
            this.isMobileMenuOpen = !this.isMobileMenuOpen;
        },
        closeMenu() {
            this.isMobileMenuOpen = false;
        }
    }
});

app.use(router);
app.mount('#app');
