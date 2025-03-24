import { createRouter, createWebHistory } from "vue-router";
import AppTodoListView from "./components/AppTodoListView.vue";
import AppPrintableView from "./components/AppPrintableView.vue";

const routes = [
    { path: "/", component: AppTodoListView },
    { path: "/printable", component: AppPrintableView },
];

const history = createWebHistory();

export default createRouter({ routes, history });
