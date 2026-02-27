<template>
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
</template>
