<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const isMobileMenuOpen = ref(false)

const toggleMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMenu = () => {
    isMobileMenuOpen.value = false
}
</script>

<template>
  <div class="app-container">
    <!-- Top Contact Bar -->
    <div class="top-bar">
        <div class="top-bar-content container">
            <span class="top-text">Atención especializada en hemodiálisis en la región</span>
            <div class="top-contact">
                <span><i class="fa-solid fa-phone"></i> +51 987 654 321</span>
                <span><i class="fa-solid fa-envelope"></i> consultas@imc.com</span>
                <a href="#" class="btn-intranet">Portal Paciente</a>
            </div>
        </div>
    </div>

    <!-- Main Navbar -->
    <header class="navbar">
        <div class="navbar-content container">
            <div class="logo">
                <router-link to="/">
                    <div class="logo-mark"><i class="fa-solid fa-notes-medical"></i> IMC</div>
                    <div class="logo-text">Instituto Médico<br>de Castilla</div>
                </router-link>
            </div>
            <nav class="nav-links">
                <router-link to="/">INICIO</router-link>
                <router-link to="/servicios">SERVICIOS</router-link>
                <router-link to="/instalaciones">INSTALACIONES</router-link>
                <router-link to="/equipo">NUESTRO EQUIPO</router-link>
                <router-link to="/ubicacion">UBICACIÓN</router-link>
                <router-link to="/noticias">NOTICIAS</router-link>
            </nav>
            <div class="mobile-menu-btn" @click="toggleMenu">
                <i class="fa-solid fa-bars"></i>
            </div>
        </div>
        <!-- Mobile Menu -->
        <div class="mobile-menu" :class="{ 'is-open': isMobileMenuOpen }">
            <nav>
                <router-link to="/" @click="closeMenu">INICIO</router-link>
                <router-link to="/servicios" @click="closeMenu">SERVICIOS</router-link>
                <router-link to="/instalaciones" @click="closeMenu">INSTALACIONES</router-link>
                <router-link to="/equipo" @click="closeMenu">EQUIPO</router-link>
                <router-link to="/ubicacion" @click="closeMenu">UBICACIÓN</router-link>
                <router-link to="/noticias" @click="closeMenu">NOTICIAS</router-link>
            </nav>
        </div>
    </header>

    <!-- Dynamic Content -->
    <main>
        <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
                <component :is="Component"></component>
            </transition>
        </router-view>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container footer-content">
            <div class="footer-col">
                <div class="logo logo-footer">
                    <div class="logo-mark"><i class="fa-solid fa-notes-medical"></i> IMC</div>
                </div>
                <p>Brindamos servicios de hemodiálisis de la más alta calidad, priorizando la salud y el bienestar de nuestros pacientes.</p>
            </div>
            <div class="footer-col">
                <h3>Enlaces Rápidos</h3>
                <router-link to="/">Inicio</router-link>
                <router-link to="/servicios">Servicios</router-link>
                <router-link to="/ubicacion">Ubicación</router-link>
            </div>
            <div class="footer-col">
                <h3>Contacto</h3>
                <p><i class="fa-solid fa-location-dot"></i> Av. Principal 123, Castilla</p>
                <p><i class="fa-solid fa-phone"></i> +51 987 654 321</p>
                <p><i class="fa-solid fa-envelope"></i> info@imc.com</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Instituto Médico de Castilla. Todos los derechos reservados.</p>
        </div>
    </footer>
  </div>
</template>
