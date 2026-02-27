import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Servicios from '../views/Servicios.vue'
import Instalaciones from '../views/Instalaciones.vue'
import Equipo from '../views/Equipo.vue'
import Ubicacion from '../views/Ubicacion.vue'
import Noticias from '../views/Noticias.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/servicios',
            name: 'servicios',
            component: Servicios
        },
        {
            path: '/instalaciones',
            name: 'instalaciones',
            component: Instalaciones
        },
        {
            path: '/equipo',
            name: 'equipo',
            component: Equipo
        },
        {
            path: '/ubicacion',
            name: 'ubicacion',
            component: Ubicacion
        },
        {
            path: '/contacto',
            name: 'contacto',
            component: Ubicacion
        },
        {
            path: '/noticias',
            name: 'noticias',
            component: Noticias
        }
    ],
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
})

export default router
