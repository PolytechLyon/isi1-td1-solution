<script setup lang="ts">
import { useTodoList } from "../composables/useTodoList.ts";
import AppTodoItem from "./AppTodoItem.vue";

const { items } = useTodoList();

</script>

<template>
  <ol>
    <app-todo-item v-for="item in items" :key="item.id" :item />
  </ol>
</template>

<style scoped>

</style>
