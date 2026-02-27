<template>
  <div>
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
  </div>
</template>

<script setup>
const submitForm = () => {
    alert('Mensaje enviado correctamente. Nos comunicaremos con usted a la brevedad.');
}
</script>
