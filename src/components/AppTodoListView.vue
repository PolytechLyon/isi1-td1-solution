<script setup lang="ts">
import AppTodoItemsList from "./AppTodoItemsList.vue";
import AppCreateTodoItem from "./AppCreateTodoItem.vue";
import AppEditTodoItem from "./AppEditTodoItem.vue";
import { useTodoList } from "../composables/useTodoList.ts";

const { editedItem } = useTodoList();
</script>

<template>
  <h1>Editable Todo List</h1>
  <router-link to="/printable">Printable list</router-link>
  <app-todo-items-list/>
  <app-create-todo-item />
  <app-edit-todo-item v-if="editedItem"/>
</template>

<style scoped>

</style>
