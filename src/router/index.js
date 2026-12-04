import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../view/HomeView.vue";
import NotFoundView from "../view/NotFoundView.vue";

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/:catchAll(.*)*',
        name: 'Not Found',
        component: NotFoundView
    }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

export default router;